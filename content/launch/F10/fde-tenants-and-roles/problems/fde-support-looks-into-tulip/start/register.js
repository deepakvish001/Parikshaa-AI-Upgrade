import { readFileSync } from "node:fs";

const visits = JSON.parse(readFileSync("visits.json", "utf8"));

export const isSociety = (society) => visits.some((visit) => visit.society === society);

// The visits of one society, oldest first.
export const visitsOf = (society) => visits.filter((visit) => visit.society === society);

export function addVisit(society, { visitor, flat }) {
  const made = { id: visits.length + 1, society, visitor, flat };
  visits.push(made);
  return made;
}
