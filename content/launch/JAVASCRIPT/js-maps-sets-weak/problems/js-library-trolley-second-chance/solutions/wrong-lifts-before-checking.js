class Trolley {
  constructor(limit) {
    this.limit = limit;
    this.used = 0;
    this.books = new Map();
  }
  put(code, width) {
    const fallen = [];
    let starred = false;
    const old = this.books.get(code);
    if (old) {
      starred = old.starred;
      this.used -= old.width;
      this.books.delete(code);
    }
    if (width > this.limit) return fallen;
    while (this.used + width > this.limit) {
      const [front, book] = this.books.entries().next().value;
      this.books.delete(front);
      if (book.starred) {
        book.starred = false;
        this.books.set(front, book);
      } else {
        this.used -= book.width;
        fallen.push(front);
      }
    }
    this.books.set(code, { width, starred });
    this.used += width;
    return fallen;
  }
  read(code) {
    const book = this.books.get(code);
    if (!book) return -1;
    this.books.delete(code);
    this.books.set(code, book);
    return book.width;
  }
  star(code) {
    const book = this.books.get(code);
    if (!book) return false;
    book.starred = true;
    return true;
  }
  codes() {
    return [...this.books.keys()];
  }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [limit, q] = lines[0].split(" ").map(Number);
const trolley = new Trolley(limit);
const out = [];
for (let i = 1; i <= q; i++) {
  const [cmd, code, width] = lines[i].split(" ");
  if (cmd === "put") {
    const fallen = trolley.put(Number(code), Number(width));
    out.push(fallen.length ? fallen.join(" ") : "none");
  } else if (cmd === "read") out.push(trolley.read(Number(code)));
  else out.push(trolley.star(Number(code)) ? "yes" : "no");
}
const left = trolley.codes();
out.push(left.length ? left.join(" ") : "none");
console.log(out.join("\n"));
