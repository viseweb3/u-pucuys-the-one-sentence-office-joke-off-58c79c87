// The One-Sentence Office Joke-Off
// Exactly one sentence, under 200 characters, one original joke about
// office life. The program writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The auto-reply that out-performs the team: a single sentence, and the
// punchline is that the most responsive colleague isn't a person at all.
const ENTRY =
  "My out-of-office reply now has an out-of-office reply, and honestly it's the most responsive colleague on the team.";

// Keep the entry valid: exactly one sentence, 1-199 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 199 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-199 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
