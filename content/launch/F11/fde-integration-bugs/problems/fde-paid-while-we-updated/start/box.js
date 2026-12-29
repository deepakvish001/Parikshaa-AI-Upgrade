import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";

// A box keeps one JSON value in a file beside the program.
//   const names = box("names-kept.json", []);
//   names.read()            what is in it, or the second word if nothing was ever written
//   names.write(["Zoya"])   puts a new value in place of the old one, whole
export function box(file, atFirst) {
  return {
    read: () => (existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : structuredClone(atFirst)),
    write(value) {
      writeFileSync(`${file}.new`, JSON.stringify(value, null, 1));
      renameSync(`${file}.new`, file);
    },
  };
}
