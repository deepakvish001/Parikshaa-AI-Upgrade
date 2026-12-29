class Store {
  put(key, value) {
    throw new Error("write put in your class");
  }
  get(key, fallback) {
    throw new Error("write get in your class");
  }
  remove(key) {
    throw new Error("write remove in your class");
  }
  keys() {
    throw new Error("write keys in your class");
  }
}

class LineFile {
  #lines = [];
  append(line) {
    this.#lines.push(line);
  }
  lines() {
    return [...this.#lines];
  }
}

class MemoryStore extends Store {
  #values = new Map();
  put(key, value) {
    const isNew = !this.#values.has(key);
    this.#values.set(key, value);
    return isNew;
  }
  get(key, fallback) {
    return this.#values.has(key) ? this.#values.get(key) : fallback;
  }
  remove(key) {
    return this.#values.delete(key);
  }
  keys() {
    return [...this.#values.keys()].sort();
  }
}

class FileStore extends Store {
  #file;
  #now = new MemoryStore();
  constructor(file) {
    super();
    this.#file = file;
    for (const line of file.lines()) {
      const [what, key, value] = line.split(" ");
      if (what === "put") this.#now.put(key, value);
      else this.#now.remove(key);
    }
  }
  put(key, value) {
    this.#file.append(`put ${key} ${value}`);
    return this.#now.put(key, value);
  }
  get(key, fallback) {
    return this.#now.get(key, fallback);
  }
  remove(key) {
    const there = this.#now.remove(key);
    if (there) this.#file.append(`drop ${key}`);
    return there;
  }
  keys() {
    return this.#now.keys();
  }
}

// ---- The program around your classes. ----
function ask(store, name, a) {
  if (name === "put") return String(store.put(a[0], a[1]));
  if (name === "get") return store.get(a[0], a[1]);
  if (name === "remove") return String(store.remove(a[0]));
  const keys = store.keys();
  const text = keys.join(" ") || "-";
  keys.length = 0;
  return text;
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const file = new LineFile();
const memory = new MemoryStore();
let filed = new FileStore(file);
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "open") filed = new FileStore(file);
  else if (name === "file") {
    const lines = file.lines();
    out.push(`${lines.length} ${lines.length ? lines[lines.length - 1] : "-"}`);
  } else {
    const x = ask(memory, name, a);
    const y = ask(filed, name, a);
    out.push(x === y ? x : `memory: ${x} file: ${y}`);
  }
}
console.log(out.join("\n"));
