import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

let visits = JSON.parse(readFileSync("visits.json", "utf8"));
let nextId = visits.length + 1;

// The visits for which test(visit) is true, oldest first.
export async function find(test) {
  await wait(5);
  return visits.filter(test).map((visit) => ({ ...visit }));
}

// Puts a visit into the register and gives it the next id.
export async function add(visit) {
  await wait(5);
  const made = { id: nextId++, ...visit };
  visits.push(made);
  return { ...made };
}

// Takes the visit with this id out, whichever society it belongs to.
export async function remove(id) {
  visits = visits.filter((visit) => visit.id !== id);
}
