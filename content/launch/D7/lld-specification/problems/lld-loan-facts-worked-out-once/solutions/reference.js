class Rule {
  work(book) {
    throw new Error("write work in your class");
  }
}

class FactBook {
  #given = new Map();
  #rules = new Map();
  #known = new Map();
  #uses = new Map(); // defined fact -> what it used in its last working
  #users = new Map(); // fact -> the defined facts that used it
  #working = [];
  give(name, value) {
    if ((this.#given.get(name) ?? 0) === value) return;
    this.#given.set(name, value);
    this.#dropUsers(name);
  }
  define(name, rule) {
    this.#rules.set(name, rule);
    this.#uses.set(name, new Set());
  }
  get(name) {
    const asker = this.#working.at(-1);
    if (asker !== undefined) {
      this.#uses.get(asker).add(name);
      if (!this.#users.has(name)) this.#users.set(name, new Set());
      this.#users.get(name).add(asker);
    }
    if (!this.#rules.has(name)) return this.#given.get(name) ?? 0;
    if (!this.#known.has(name)) {
      this.#working.push(name);
      const value = this.#rules.get(name).work(this);
      this.#working.pop();
      this.#known.set(name, value);
    }
    return this.#known.get(name);
  }
  #dropUsers(name) {
    for (const user of [...(this.#users.get(name) ?? [])]) {
      if (this.#known.has(user)) this.#drop(user);
    }
  }
  #drop(name) {
    this.#known.delete(name);
    for (const used of this.#uses.get(name)) this.#users.get(used).delete(name);
    this.#uses.get(name).clear();
    this.#dropUsers(name);
  }
}

class AllTrue extends Rule {
  #names;
  constructor(names) {
    super();
    this.#names = [...names];
  }
  work(book) {
    return this.#names.every((name) => book.get(name) !== 0) ? 1 : 0;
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
