import { readFileSync, writeFileSync } from "node:fs";

// The job cards of last night: {id, car, customer, state: "sent" or "failed", reason, tries, bill}.
const cards = JSON.parse(readFileSync("cards.json", "utf8"));

export const allCards = () => structuredClone(cards);
export const getCard = (id) => structuredClone(cards.find((c) => c.id === id)); // undefined, if there is none

// updateCard("JC-104", { tries: 2 }) changes these fields of one card and keeps them on the disk.
export function updateCard(id, fields) {
  Object.assign(cards.find((c) => c.id === id), fields);
  writeFileSync("cards.json", JSON.stringify(cards));
}
