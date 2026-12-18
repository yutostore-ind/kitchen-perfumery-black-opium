import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Kitchen Perfumery: An Inspired-By Black Opium Recipe
// One 30 ml spray: 5.0 g fragrance (20%) in 20 g perfumer's alcohol,
// every amount in grams a beginner can weigh on a kitchen scale.
const entry = [
  "Black Opium at Home, one 30 ml spray (25 g, 20% fragrance).",
  "Top: pear accord 0.4 g, pink pepper oil 0.2 g.",
  "Heart: jasmine absolute 0.7 g, orange blossom absolute 0.6 g.",
  "Base: coffee absolute 1.0 g, vanilla absolute 1.3 g, patchouli oil 0.4 g, cedarwood oil 0.4 g.",
  "Weigh the base into a clean glass bottle first, then heart, then top; add 20 g perfumer's alcohol, cap and shake 30 seconds. Macerate 14 days in a dark cupboard, shaking daily the first week, then rest 3 more days; the coffee softens into the vanilla like espresso over warm milk.",
  "Patch-test one spray inside your elbow, wait 24 hours, and wear only if there is no itch or redness. Keep away from eyes and flames.",
].join("\n");

const MAX_ENTRY_CHARS = 1000;

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (text.length < 1 || text.length > MAX_ENTRY_CHARS) {
    throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${text.length}`);
  }
}

validate(entry);

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${entry.length} characters to ${outputPath}`);
