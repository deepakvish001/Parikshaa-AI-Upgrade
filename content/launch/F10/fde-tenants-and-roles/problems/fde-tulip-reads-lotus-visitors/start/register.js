import { readFileSync } from "node:fs";

// One table for every society of this install.
const visits = JSON.parse(readFileSync("visits.json", "utf8"));

// The visits for which test(visit) is true, oldest first.
export function find(test) {
  return visits.filter(test).map((visit) => ({ ...visit }));
}

// Puts a visit into the table and gives it the next id.
export function add(visit) {
  const made = { id: visits.length + 1, ...visit };
  visits.push(made);
  return { ...made };
}
