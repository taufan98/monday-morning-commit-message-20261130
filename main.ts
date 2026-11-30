import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for make.fun bounty "The Monday Morning Commit Message" (u-carbon-forge-the-monday-morning-commit-message-e1c0ff59).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
const ENTRY = `fix: production broke Monday morning because Friday's deploy finally finished — on Monday, in production, all at once`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
