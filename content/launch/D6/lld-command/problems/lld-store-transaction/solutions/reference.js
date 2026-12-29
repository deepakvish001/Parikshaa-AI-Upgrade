class Store {
  #values = new Map();
  has(key) {
    return this.#values.has(key);
  }
  get(key) {
    return this.#values.get(key) ?? 0;
  }
  set(key, value) {
    this.#values.set(key, value);
  }
  remove(key) {
    this.#values.delete(key);
  }
}

class Change {
  apply(store) {
    throw new Error("write apply in your class");
  }
  undo(store) {
    throw new Error("write undo in your class");
  }
}

class Put extends Change {
  #key;
  #value;
  #wasThere = false;
  #old = 0;
  constructor(key, value) {
    super();
    this.#key = key;
    this.#value = value;
  }
  apply(store) {
    this.#wasThere = store.has(this.#key);
    this.#old = store.get(this.#key);
    store.set(this.#key, this.#value);
    return true;
  }
  undo(store) {
    if (this.#wasThere) store.set(this.#key, this.#old);
    else store.remove(this.#key);
  }
}

class Take extends Change {
  #key;
  #amount;
  constructor(key, amount) {
    super();
    this.#key = key;
    this.#amount = amount;
  }
  apply(store) {
    if (!store.has(this.#key) || store.get(this.#key) < this.#amount) return false;
    store.set(this.#key, store.get(this.#key) - this.#amount);
    return true;
  }
  undo(store) {
    store.set(this.#key, store.get(this.#key) + this.#amount);
  }
}

class Transaction {
  #store;
  #queue = [];
  #state = "open";
  constructor(store) {
    this.#store = store;
  }
  add(change) {
    if (this.#state !== "open") return false;
    this.#queue.push(change);
    return true;
  }
  commit() {
    if (this.#state !== "open") return false;
    const made = [];
    for (const change of this.#queue) {
      if (!change.apply(this.#store)) {
        for (const past of made.reverse()) past.undo(this.#store);
        this.#state = "failed";
        return false;
      }
      made.push(change);
    }
    this.#state = "committed";
    return true;
  }
  rollback() {
    if (this.#state !== "open") return false;
    this.#queue = [];
    this.#state = "cancelled";
    return true;
  }
  state() {
    return this.#state;
  }
}

// ---- The program around your classes. ----
let diary = [];

class Note extends Change {
  constructor(word, ok) {
    super();
    this.word = word;
    this.ok = ok;
  }
  apply() {
    diary.push(this.ok ? this.word : "no-" + this.word);
    return this.ok;
  }
  undo() {
    diary.push("back-" + this.word);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const store = new Store();
const all = { a: new Transaction(store), b: new Transaction(store), c: new Transaction(store) };
for (const row of rows.slice(1)) {
  const [name, t, key, word] = row.trim().split(" ");
  if (name === "get") out.push(store.has(t) ? store.get(t) : "none");
  else if (name === "diary") {
    out.push(diary.join(" ") || "-");
    diary = [];
  } else if (name === "begin") all[t] = new Transaction(store);
  else if (name === "state") out.push(all[t].state());
  else if (name === "commit") out.push(all[t].commit() ? "yes" : "no");
  else if (name === "rollback") out.push(all[t].rollback() ? "yes" : "no");
  else {
    let change;
    if (name === "put") change = new Put(key, Number(word));
    else if (name === "take") change = new Take(key, Number(word));
    else change = new Note(key, word === "yes");
    out.push(all[t].add(change) ? "queued" : "closed");
  }
}
console.log(out.join("\n"));
