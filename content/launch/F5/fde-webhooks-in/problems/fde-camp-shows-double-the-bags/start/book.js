import { existsSync, readFileSync, writeFileSync } from "node:fs";

// The book of the camps, in the file book.json. It is written whole, in one go.
export function readBook() {
  if (!existsSync("book.json")) return { camps: {}, seen: [] };
  return JSON.parse(readFileSync("book.json", "utf8"));
}

export function writeBook(book) {
  writeFileSync("book.json", JSON.stringify(book));
}
