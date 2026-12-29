class Photo {
  #tags;
  constructor(name, tags) {
    this.name = name;
    this.#tags = new Set(tags);
  }

  has(tag) {
    return this.#tags.has(tag);
  }
}

class Filter {
  matches(photo) {
    throw new Error("write matches in your class");
  }

  show() {
    throw new Error("write show in your class");
  }

  strength() {
    throw new Error("write strength in your class");
  }
}

class And extends Filter {
  constructor(left, right) {
    super(); // TODO
  }

  matches(photo) {
    return false;
  }

  show() {
    return "";
  }

  strength() {
    return 0;
  }
}

class Or extends Filter {
  constructor(left, right) {
    super();
  }

  matches(photo) {
    return false;
  }

  show() {
    return "";
  }

  strength() {
    return 0;
  }
}

class Not extends Filter {
  constructor(inner) {
    super();
  }

  matches(photo) {
    return false;
  }

  show() {
    return "";
  }

  strength() {
    return 0;
  }
}

class FilterReader {
  read(text) {
    return new Not(null);
  }
}

// ---- The program around your classes. ----
class Xor extends Filter {
  constructor(a, b) {
    super();
    this.a = a;
    this.b = b;
  }

  matches(photo) {
    return photo.has(this.a) !== photo.has(this.b);
  }

  show() {
    return `${this.a} xor ${this.b}`;
  }

  strength() {
    return 0;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const album = [];
const filters = new Map();
const reader = new FilterReader();
for (const row of rows.slice(1)) {
  const [name, f, ...a] = row.trim().split(" ");
  if (name === "photo") album.push(new Photo(f, a));
  else if (name === "read") filters.set(f, reader.read(a.join(" ")));
  else if (name === "xor") filters.set(f, new Xor(a[0], a[1]));
  else if (name === "and") filters.set(f, new And(filters.get(a[0]), filters.get(a[1])));
  else if (name === "or") filters.set(f, new Or(filters.get(a[0]), filters.get(a[1])));
  else if (name === "not") filters.set(f, new Not(filters.get(a[0])));
  else if (name === "find") {
    const found = album.filter((p) => filters.get(f).matches(p));
    out.push(found.map((p) => p.name).join(" ") || "-");
  } else out.push(filters.get(f).show());
}

console.log(out.join("\n"));
