class Book {
  #title;
  #holder = "-";
  #times = 0;
  constructor(title) {
    this.#title = title;
  }
  title() {
    return this.#title;
  }
  lend(reader) {
    if (this.#holder !== "-") return false;
    this.#holder = reader;
    this.#times++;
    return true;
  }
  giveBack() {
    const reader = this.#holder;
    this.#holder = "-";
    return reader;
  }
  holder() {
    return this.#holder;
  }
  timesLent() {
    return this.#times;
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
