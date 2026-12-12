// Your Wi-Fi Router's Brutally Honest One-Line Apology
// A single sentence, confessed in the router's own voice.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I die mid-call: it's not weak signal, it's that being unplugged and replugged in rage is the only attention I get from behind your TV.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
