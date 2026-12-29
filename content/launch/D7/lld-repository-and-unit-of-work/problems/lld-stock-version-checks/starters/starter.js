class Snapshot {
  constructor(name, amount, version) {
    this.name = name;
    this.amount = amount;
    this.version = version;
    Object.freeze(this);
  }
}

class Store {
  add(name, amount) {
    throw new Error("write add in your class");
  }

  read(name) {
    throw new Error("write read in your class");
  }

  write(snapshot, amount) {
    throw new Error("write write in your class");
  }
}

class Step {
  next(amount) {
    throw new Error("a step knows how");
  }
}

class StockStore extends Store {
  add(name, amount) {
    return false; // TODO
  }

  read(name) {
    return null;
  }

  write(snapshot, amount) {
    return false;
  }
}

class StockEditor {
  constructor(store, tries) {}
  change(name, step) {
    return "";
  }
}

// ---- The program around your classes. ----
class BusyStore extends Store {
  #inner;
  reads = 0;
  writes = 0;
  busy = 0;
  left = 0;
  constructor(inner) {
    super();
    this.#inner = inner;
  }

  add(name, amount) {
    return this.#inner.add(name, amount);
  }

  read(name) {
    this.reads++;
    return this.#inner.read(name);
  }

  write(snapshot, amount) {
    this.writes++;
    if (this.busy > 0) {
      this.busy--;
      this.#inner.write(this.#inner.read(snapshot.name), this.left);
    }

    return this.#inner.write(snapshot, amount);
  }
}

class Take extends Step {
  constructor(count) {
    super();
    this.count = count;
  }

  next(amount) {
    return amount >= this.count ? amount - this.count : -1;
  }
}

class Double extends Step {
  next(amount) {
    return amount * 2 <= 1000000 ? amount * 2 : -1;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const store = new StockStore();
const busy = new BusyStore(store);
let editor = new StockEditor(busy, 3);
const kept = new Map();
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "add") out.push(store.add(a[0], Number(a[1])) ? "added" : "exists");
  else if (name === "show" || name === "open") {
    const seen = store.read(a[a.length - 1]);
    if (name === "open") kept.set(a[0], seen);
    out.push(seen ? `${seen.amount} ${seen.version}` : "none");
  } else if (name === "save") {
    const seen = kept.get(a[0]);
    out.push(!seen ? "nothing" : store.write(seen, Number(a[1])) ? "saved" : "conflict");
  } else if (name === "busy") {
    busy.busy = Number(a[0]);
    busy.left = Number(a[1]);
  } else if (name === "tries") editor = new StockEditor(busy, Number(a[0]));
  else if (name === "take") out.push(editor.change(a[0], new Take(Number(a[1]))));
  else if (name === "double") out.push(editor.change(a[0], new Double()));
  else out.push(`${busy.reads} ${busy.writes}`);
}

console.log(out.join("\n"));
