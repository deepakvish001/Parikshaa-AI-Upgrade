class Store {
  open(name) {
    throw new Error("the program writes open");
  }

  next(handle) {
    throw new Error("the program writes next");
  }

  close(handle) {
    throw new Error("the program writes close");
  }
}

class LogFile {
  constructor(store) {
    this.store = store;
    this.handle = 0;
  }

  open(name) {
    this.handle = this.store.open(name);
    return this.handle !== 0;
  }

  nextLine() {
    return this.store.next(this.handle);
  }

  close() {
    this.store.close(this.handle);
    this.handle = 0;
  }
}

class SafeReader {
  constructor(store) {
    this.file = new LogFile(store);
  }

  each(name, task) {
    return false; // TODO: then build the other methods on it, and LogFile can go
  }

  count(name) {
    if (!this.file.open(name)) return -1;
    let lines = 0;
    while (this.file.nextLine() !== null) lines++;
    this.file.close();
    return lines;
  }

  first(name, n) {
    return [];
  }
}

// ---- The program around your classes. ----
const out = [];

class PrintedStore extends Store {
  files = new Map();
  opened = new Map();
  last = 0;
  reads = 0;
  open(name) {
    if (!this.files.has(name)) {
      out.push(`missing ${name}`);
      return 0;
    }

    out.push(`open ${name}`);
    this.opened.set(++this.last, { name, at: 0 });
    return this.last;
  }

  next(handle) {
    this.reads++;
    const file = this.opened.get(handle);
    if (file === undefined) {
      out.push("misuse");
      return null;
    }

    return this.files.get(file.name)[file.at++] ?? null;
  }

  close(handle) {
    const file = this.opened.get(handle);
    out.push(file === undefined ? "misuse" : `close ${file.name}`);
    this.opened.delete(handle);
  }
}

function find(reader, name, word) {
  let seen = 0;
  let at = 0;
  reader.each(name, (line) => {
    seen++;
    if (line === word) at = seen;
    return at === 0;
  });

  return at;
}

function check(reader, name, word) {
  try {
    const found = reader.each(name, (line) => {
      if (line === word) throw new Error(line);
      return true;
    });

    return found ? "clean" : "no file";
  } catch (error) {
    return `error ${error.message}`;
  }
}

function pairs(reader, a, b) {
  let equal = 0;
  reader.each(a, (x) => {
    reader.each(b, (y) => {
      if (x === y) equal++;
      return true;
    });

    return true;
  });

  return equal;
}

const store = new PrintedStore();
const reader = new SafeReader(store);
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
for (const row of rows.slice(1)) {
  const [kind, ...a] = row.trim().split(" ");
  if (kind === "file") store.files.set(a[0], a.slice(1));
  else if (kind === "count") out.push(reader.count(a[0]));
  else if (kind === "first") out.push(reader.first(a[0], Number(a[1])).join(" ") || "-");
  else if (kind === "find") out.push(find(reader, a[0], a[1]));
  else if (kind === "check") out.push(check(reader, a[0], a[1]));
  else if (kind === "pairs") out.push(pairs(reader, a[0], a[1]));
  else out.push(`reads ${store.reads} open ${store.opened.size}`);
}

console.log(out.join("\n"));
