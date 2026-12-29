class Book {
  constructor(title) {} // TODO
  title() {
    return "";
  }

  lend(reader) {
    return false;
  }

  giveBack() {
    return "";
  }

  holder() {
    return "";
  }

  timesLent() {
    return 0;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const copies = new Map();
for (const row of rows.slice(1)) {
  const [command, sticker, word] = row.trim().split(" ");
  const book = copies.get(sticker);
  if (command === "add") copies.set(sticker, new Book(word));
  else if (command === "lend") out.push(book.lend(word) ? "lent" : "refused");
  else if (command === "back") out.push(book.giveBack());
  else if (command === "holder") out.push(book.holder());
  else if (command === "times") out.push(book.timesLent());
  else out.push(book.title());
}

console.log(out.join("\n"));
