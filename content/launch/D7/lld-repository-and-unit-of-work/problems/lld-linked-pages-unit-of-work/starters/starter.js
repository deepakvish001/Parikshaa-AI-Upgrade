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
  constructor(database) {} // TODO
  registerNew(page) {
    return false;
  }

  registerChanged(page) {
    return false;
  }

  registerRemoved(page) {
    return false;
  }

  rollback() {}
  commit() {
    return 0;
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
