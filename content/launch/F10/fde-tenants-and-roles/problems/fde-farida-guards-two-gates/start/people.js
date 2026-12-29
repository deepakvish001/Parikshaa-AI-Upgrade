import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

const people = new Map(Object.entries(JSON.parse(readFileSync("people.json", "utf8"))));

export const isPerson = (id) => people.has(id);

// The societies this person works at, and the role there: [{society, role}], in no useful order.
// The list comes from the agency's server, so it takes a moment.
export async function placesOf(id) {
  await wait(15);
  return (people.get(id) ?? []).map((place) => ({ ...place }));
}
