class BookWalk {
  #books;
  #place;
  constructor(books, place = 0) {
    this.#books = books;
    this.#place = place;
  }
  hasNext() {
    return this.#place < this.#books.length;
  }
  next() {
    return this.hasNext() ? this.#books[this.#place++] : "none";
  }
  restart() {
    this.#place = 0;
  }
  fork() {
    return new BookWalk(this.#books, this.#place);
  }
}

class Bookshelf {
  #books = [];
  add(title) {
    this.#books.push(title);
  }
  walk() {
    return new BookWalk(this.#books);
  }
}

// ---- The program around your classes. ----
function pairs(shelf) {
  const found = [];
  const first = shelf.walk();
  while (first.hasNext()) {
    const title = first.next();
    const second = first.fork();
    while (second.hasNext()) found.push(title + "+" + second.next());
  }
  return found.join(" ") || "-";
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const shelves = new Map();
const walks = new Map();
const shelfOf = (name) => {
  if (!shelves.has(name)) shelves.set(name, new Bookshelf());
  return shelves.get(name);
};
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "add") shelfOf(a).add(b);
  else if (name === "walk") walks.set(a, shelfOf(b).walk());
  else if (name === "more") out.push(walks.get(a).hasNext() ? "yes" : "no");
  else if (name === "next") out.push(walks.get(a).next());
  else if (name === "restart") walks.get(a).restart();
  else if (name === "fork") walks.set(b, walks.get(a).fork());
  else out.push(pairs(shelfOf(a)));
}
console.log(out.join("\n"));
