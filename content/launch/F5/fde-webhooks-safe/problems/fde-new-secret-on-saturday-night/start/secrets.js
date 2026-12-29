import { existsSync, readFileSync, writeFileSync } from "node:fs";

// Keeps one JSON value in a file that only our server can read.
const first = { current: "kept-in-the-drawer", old: null };

export const readSecrets = () => (existsSync("secrets.json") ? JSON.parse(readFileSync("secrets.json", "utf8")) : first);
export const writeSecrets = (value) => writeFileSync("secrets.json", JSON.stringify(value));
