import { readFileSync, writeFileSync } from "node:fs";

const read = (file) => JSON.parse(readFileSync(file, "utf8"));

// The rules for everyone: {creditDays: 30, discount: 5, sms: true}. Head office changes them now and then.
export const readDefaults = () => read("defaults.json");
export const writeDefaults = (defaults) => writeFileSync("defaults.json", JSON.stringify(defaults));

// {name: "Raftaar Taxi", own: {discount: 12, key: "…"}}, or undefined. `own` holds only what is different for this fleet.
export const readFleet = (id) => {
  const fleets = read("fleets.json");
  return Object.hasOwn(fleets, id) ? fleets[id] : undefined;
};
export function writeOwn(id, own) {
  const fleets = read("fleets.json");
  fleets[id].own = own;
  writeFileSync("fleets.json", JSON.stringify(fleets));
}
