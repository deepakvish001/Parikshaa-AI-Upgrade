import { readFile, writeFile } from "node:fs/promises";

// What a person must look at by hand. It is kept in mend-list.json, so a restart loses nothing.
let last = Promise.resolve();

export async function readMendList() {
  try {
    return JSON.parse(await readFile("mend-list.json", "utf8"));
  } catch {
    return [];
  }
}

export function addToMendList(entry) {
  last = last.then(async () => writeFile("mend-list.json", JSON.stringify([...(await readMendList()), entry])));
  return last;
}
