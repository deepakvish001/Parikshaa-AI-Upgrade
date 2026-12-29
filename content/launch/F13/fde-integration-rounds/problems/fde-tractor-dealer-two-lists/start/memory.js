import { readFileSync, writeFileSync } from "node:fs";

// One JSON value that stays after a restart.
export const load = () => JSON.parse(readFileSync("memory.json", "utf8"));
export const save = (value) => writeFileSync("memory.json", JSON.stringify(value, null, 1));
