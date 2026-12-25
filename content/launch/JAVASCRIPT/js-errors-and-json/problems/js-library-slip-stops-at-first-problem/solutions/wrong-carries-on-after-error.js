const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const read = () => data[pos++];

function checkSlip(books, limit) {
  if (books.length === 0) throw new Error("empty slip");
  if (books.length > limit) throw new Error("too many books");
}

function lendSlip(shelf, books, limit) {
  let given = 0;
  try {
    checkSlip(books, limit);
  } catch (e) {
    return `stopped after 0: ${e.message}`;
  }
  let first = null;
  for (const book of books) {
    try {
      shelf.lend(book);
      given++;
    } catch (e) {
      if (first === null) first = e.message;
    }
  }
  if (first !== null) return `stopped after ${given}: ${first}`;
  return `lent ${given}`;
}

const b = read();
const q = read();
const limit = read();
const copies = [];
for (let i = 0; i < b; i++) copies.push(read());
const torn = [];
for (let i = 0; i < b; i++) torn.push(read());
let total = copies.reduce((s, x) => s + x, 0);
let calls = 0;
const shelf = {
  lend(book) {
    calls++;
    if (book > b) throw new Error(`unknown book ${book}`);
    if (torn[book - 1]) throw new Error(`torn tag, try ${calls}`);
    if (copies[book - 1] === 0) throw new Error(`no copy of ${book}`);
    copies[book - 1]--;
    total--;
  },
};
const out = [];
for (let i = 0; i < q; i++) {
  const kind = read();
  const k = read();
  const books = [];
  for (let j = 0; j < k; j++) books.push(read());
  if (kind === 1) {
    try {
      checkSlip(books, limit);
      out.push("fine");
    } catch (e) {
      out.push(e instanceof Error ? `refused: ${e.message}` : "not an Error");
    }
  } else {
    out.push(`${lendSlip(shelf, books, limit)} | left ${total}`);
  }
}
console.log(out.join("\n"));
