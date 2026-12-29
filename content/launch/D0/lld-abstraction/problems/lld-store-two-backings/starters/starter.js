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
  put(key, value) {
    return false; // TODO
  }

  get(key, fallback) {
    return "";
  }

  remove(key) {
    return false;
  }

  keys() {
    return [];
  }
}

class FileStore extends Store {
  constructor(file) {
    super();
  }

  put(key, value) {
    return false;
  }

  get(key, fallback) {
    return "";
  }

  remove(key) {
    return false;
  }

  keys() {
    return [];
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
