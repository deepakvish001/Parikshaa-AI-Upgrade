class Page {
  constructor(id, parent, title) {
    this.id = id;
    this.parent = parent;
    this.title = title;
  }
}

class Database {
  insert(page) {
    throw new Error("a database knows how");
  }
  update(page) {
    throw new Error("a database knows how");
  }
  remove(page) {
    throw new Error("a database knows how");
  }
}

class UnitOfWork {
  #database;
  #fresh = new Map();
  #changed = new Map();
  #removed = new Map();
  constructor(database) {
    this.#database = database;
  }
  registerNew(page) {
    if ([this.#fresh, this.#changed, this.#removed].some((m) => m.has(page.id))) return false;
    this.#fresh.set(page.id, page);
    return true;
  }
  registerChanged(page) {
    if (this.#removed.has(page.id)) return false;
    if (!this.#fresh.has(page.id)) this.#changed.set(page.id, page);
    return true;
  }
  registerRemoved(page) {
    if (this.#removed.has(page.id)) return false;
    if (!this.#fresh.delete(page.id)) {
      this.#changed.delete(page.id);
      this.#removed.set(page.id, page);
    }
    return true;
  }
  rollback() {
    this.#fresh.clear();
    this.#changed.clear();
    this.#removed.clear();
  }
  commit() {
    const writes = this.#fresh.size + this.#changed.size + this.#removed.size;
    const done = new Set();
    for (const page of this.#fresh.values()) this.#insert(page, done);
    for (const page of this.#changed.values()) this.#database.update(page);
    for (const page of this.#removed.values()) this.#remove(page, done);
    this.rollback();
    return writes;
  }
  #insert(page, done) {
    if (done.has(page.id)) return;
    done.add(page.id);
    const parent = this.#fresh.get(page.parent);
    if (parent) this.#insert(parent, done);
    this.#database.insert(page);
  }
  #remove(page, done) {
    if (done.has(page.id)) return;
    done.add(page.id);
    for (const other of this.#removed.values()) {
      if (other.parent === page.id) this.#remove(other, done);
    }
    this.#database.remove(page);
  }
}

// ---- The program around your classes. ----
class WriteBook extends Database {
  total = 0;
  fresh = [];
  #note(text) {
    this.total++;
    this.fresh.push(text);
  }
  insert(page) {
    this.#note(`+${page.id}:${page.title}`);
  }
  update(page) {
    this.#note(`~${page.id}:${page.title}`);
  }
  remove(page) {
    this.#note(`-${page.id}`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const book = new WriteBook();
const units = [new UnitOfWork(book), new UnitOfWork(book)];
let unit = units[0];
const pages = new Map();
const yes = (ok) => out.push(ok ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "page") pages.set(a[0], new Page(a[0], a[1], a[2]));
  else if (name === "title") pages.get(a[0]).title = a[1];
  else if (name === "use") unit = units[Number(a[0]) - 1];
  else if (name === "new") yes(unit.registerNew(pages.get(a[0])));
  else if (name === "change") yes(unit.registerChanged(pages.get(a[0])));
  else if (name === "remove") yes(unit.registerRemoved(pages.get(a[0])));
  else if (name === "rollback") unit.rollback();
  else if (name === "written") out.push(book.total);
  else {
    const count = unit.commit();
    out.push([count, ...book.fresh].join(" "));
    book.fresh = [];
  }
}
console.log(out.join("\n"));
