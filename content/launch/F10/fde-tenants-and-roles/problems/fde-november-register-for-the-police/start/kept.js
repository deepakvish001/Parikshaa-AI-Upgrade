import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Files that were made once and are kept, for the whole install.
// A name has small letters, digits, "-" and "." only.
const place = (name) => {
  if (!/^[a-z0-9.-]+$/.test(name)) throw new Error(`Not a name for a kept file: ${name}`);
  return `kept/${name}`;
};

// The text of the file, or undefined.
export function readKept(name) {
  return existsSync(place(name)) ? readFileSync(place(name), "utf8") : undefined;
}

export function writeKept(name, text) {
  mkdirSync("kept", { recursive: true });
  writeFileSync(place(name), text);
}
