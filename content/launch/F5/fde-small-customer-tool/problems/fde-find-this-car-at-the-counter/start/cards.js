import { readFile } from "node:fs/promises";

// The job cards of all workshops, as the sync of last night brought them:
// {syncedAt: "28 Dec, 11:40 pm", cards: [{car, name, phone, work, at}, …]} in no order. `at` is a time such as "2026-12-28T17:05".
export async function readCards() {
  return JSON.parse(await readFile("cards.json", "utf8"));
}
