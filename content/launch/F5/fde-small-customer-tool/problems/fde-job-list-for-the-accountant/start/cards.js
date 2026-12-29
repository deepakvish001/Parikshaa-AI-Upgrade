import { readFile } from "node:fs/promises";

// The job cards of the month, in the order of the register:
// {no, day, city, customer, phone, work, paise}. A refund has paise below 0.
export async function readCards() {
  return JSON.parse(await readFile("cards.json", "utf8"));
}
