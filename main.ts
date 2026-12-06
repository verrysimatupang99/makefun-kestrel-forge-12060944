import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const scene = "On 17 Aug 2027 I hear my West Texas Bitcoin mine power down:";
const mechanism = "AI data centers outbid miners in ERCOT at $180/MWh; 2.8 GW idle;";
const turn = "hashrate drops 18%, yet BTC ends 2027 above $200,000.";

const prediction = [scene, mechanism, turn].join(" ");

function assertSingleGateLine(text: string): void {
  const characters = [...text].length;
  if (!text.trim()) {
    throw new Error("entry.txt would be blank");
  }
  if (characters > 180) {
    throw new Error(`entry is ${characters} characters; gate maximum is 180`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must remain one line");
  }
}

assertSingleGateLine(prediction);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}
writeFileSync(join(outputDir, "entry.txt"), prediction, { encoding: "utf8" });
