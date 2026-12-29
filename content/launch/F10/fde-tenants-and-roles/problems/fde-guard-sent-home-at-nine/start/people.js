import { readFileSync, writeFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

// The people of all societies: {id, society, name, pin, role}. They stay in people.json, also over a restart.
const people = new Map(JSON.parse(readFileSync("people.json", "utf8")).map((one) => [one.id, one]));

// The person with this id, or undefined.
export async function getPerson(id) {
  await wait(5);
  const found = people.get(id);
  return found && { ...found };
}

// Writes these fields, new ones too, into the person and returns the person.
export async function changePerson(id, fields) {
  await wait(5);
  Object.assign(people.get(id), fields);
  writeFileSync("people.json", JSON.stringify([...people.values()]));
  return { ...people.get(id) };
}
