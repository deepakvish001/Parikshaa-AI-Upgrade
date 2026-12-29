class Rule {
  work(book) {
    throw new Error("write work in your class");
  }
}

class FactBook {
  give(name, value) {} // TODO
  define(name, rule) {}
  get(name) {
    return 0;
  }
}

class AllTrue extends Rule {
  constructor(names) {
    super();
  }

  work(book) {
    return 0;
  }
}

// ---- The program around your classes. ----
class Own extends Rule {
  constructor(work) {
    super();
    this.work = work;
  }
}

function make(word, a) {
  if (word === "alltrue") return new AllTrue(a.slice(1));
  if (word === "sum") return new Own((book) => Math.min(1000000, a.slice(1).reduce((s, f) => s + book.get(f), 0)));
  if (word === "least") return new Own((book) => (book.get(a[0]) >= Number(a[1]) ? 1 : 0));
  return new Own((book) => book.get(book.get(a[0]) !== 0 ? a[1] : a[2]));
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const books = { a: new FactBook(), b: new FactBook() };
let notes = [];
let now = books.a;
for (const row of rows.slice(1)) {
  const [word, name, ...a] = row.trim().split(" ");
  if (word === "use") now = books[name];
  else if (word === "give") now.give(name, Number(a[0]));
  else if (word === "get") {
    notes = [];
    const value = now.get(name);
    out.push(`${value} ${notes.join(" ") || "-"}`);
  } else {
    const rule = make(word, a);
    now.define(name, new Own((book) => {
      notes.push(name);
      return rule.work(book);
    }));
  }
}

console.log(out.join("\n"));
