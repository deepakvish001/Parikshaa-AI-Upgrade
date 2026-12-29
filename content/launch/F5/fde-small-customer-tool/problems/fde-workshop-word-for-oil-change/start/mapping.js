import { readFileSync, writeFileSync } from "node:fs";

const read = (file) => JSON.parse(readFileSync(file, "utf8"));

export const codes = read("codes.json"); // what the workshops write: ["OIL-CHG", …]
export const items = read("items.json"); // what billing knows: [{id: "SV-1001", name, active}, …]; active is false once billing has withdrawn an item

// {version: 7, to: {"OIL-CHG": "SV-1001", …}}. A code that is not in `to` has no item yet.
export const readMapping = () => read("mapping.json");
export const writeMapping = (mapping) => writeFileSync("mapping.json", JSON.stringify(mapping));
