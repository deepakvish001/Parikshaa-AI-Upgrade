import { existsSync, readFileSync, writeFileSync } from "node:fs";

// The book of answers. Nothing in it is ever changed or taken out; it can only grow. It lies in book.json.
const read = () => (existsSync("book.json") ? JSON.parse(readFileSync("book.json", "utf8")) : []);

export const readBook = read;

export function addToBook({ child, purpose, answer, version, by }) {
  const book = read();
  // The creche's clock moves on by one minute with each entry.
  const at = new Date(Date.parse("2027-01-18T04:30:00Z") + book.length * 60_000).toISOString();
  const entry = { no: book.length + 1, child, purpose, answer, version, by, at };
  writeFileSync("book.json", JSON.stringify([...book, entry], null, 1));
  return entry;
}
