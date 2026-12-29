class Source {
  read(key) {
    throw new Error("write read in your class");
  }
}

class Trimmed extends Source {
  constructor(inner, limit) {
    super(); // TODO
  }

  read(key) {
    return "";
  }
}

class Masked extends Source {
  constructor(inner, keep) {
    super();
  }

  read(key) {
    return "";
  }
}

class Counted extends Source {
  constructor(inner) {
    super();
  }

  read(key) {
    return "";
  }

  reads() {
    return 0;
  }

  letters() {
    return 0;
  }
}

// ---- The program around your classes. ----
class Shelf extends Source {
  texts = new Map();
  fetches = 0;
  read(key) {
    this.fetches++;
    return this.texts.get(key) ?? "";
  }
}

class Flipped extends Source {
  constructor(inner) {
    super();
    this.inner = inner;
  }

  read(key) {
    return [...this.inner.read(key)].reverse().join("");
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const shelf = new Shelf();
let stack = shelf;
let counters = [];
for (const row of rows.slice(1)) {
  const [name, a, text] = row.trim().split(" ");
  if (name === "put") shelf.texts.set(a, text);
  else if (name === "new") {
    stack = shelf;
    counters = [];
  } else if (name === "trim") stack = new Trimmed(stack, Number(a));
  else if (name === "mask") stack = new Masked(stack, Number(a));
  else if (name === "flip") stack = new Flipped(stack);
  else if (name === "count") {
    stack = new Counted(stack);
    counters.push(stack);
  } else if (name === "read") out.push(stack.read(a) || "-");
  else if (name === "counts") out.push(counters.map((c) => `${c.reads()}:${c.letters()}`).join(" ") || "-");
  else out.push(shelf.fetches);
}

console.log(out.join("\n"));
