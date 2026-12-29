import { readFileSync } from "node:fs";

const read = (name) => JSON.parse(readFileSync(name, "utf8"));

// Both tables hold the rows of all societies, in no useful order.
export const visits = () => read("visits.json"); // {society, slip, visitor, flat, in, out}
export const flats = () => read("flats.json"); // {society, flat, owner}
