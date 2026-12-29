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

class Tag extends Filter {
  #tag;
  constructor(tag) {
    super();
    this.#tag = tag;
  }
  matches(photo) {
    return photo.has(this.#tag);
  }
  show() {
    return this.#tag;
  }
  strength() {
    return 4;
  }
}

function inside(part, whole) {
  return part.strength() < whole.strength() ? `( ${part.show()} )` : part.show();
}

class And extends Filter {
  #left;
  #right;
  constructor(left, right) {
    super();
    this.#left = left;
    this.#right = right;
  }
  matches(photo) {
    return this.#left.matches(photo) && this.#right.matches(photo);
  }
  show() {
    return `${inside(this.#left, this)} and ${inside(this.#right, this)}`;
  }
  strength() {
    return 2;
  }
}

class Or extends Filter {
  #left;
  #right;
  constructor(left, right) {
    super();
    this.#left = left;
    this.#right = right;
  }
  matches(photo) {
    return this.#left.matches(photo) || this.#right.matches(photo);
  }
  show() {
    return `${inside(this.#left, this)} or ${inside(this.#right, this)}`;
  }
  strength() {
    return 1;
  }
}

class Not extends Filter {
  #inner;
  constructor(inner) {
    super();
    this.#inner = inner;
  }
  matches(photo) {
    return !this.#inner.matches(photo);
  }
  show() {
    return `not ${inside(this.#inner, this)}`;
  }
  strength() {
    return 3;
  }
}

class FilterReader {
  #words = [];
  read(text) {
    this.#words = text.split(" ").reverse(); // the next word is the last one
    return this.#any();
  }
  #follows(word) {
    if (this.#words.at(-1) !== word) return false;
    this.#words.pop();
    return true;
  }
  #any() {
    let found = this.#all();
    while (this.#follows("or")) found = new Or(found, this.#all());
    return found;
  }
  #all() {
    let found = this.#one();
    while (this.#follows("and")) found = new And(found, this.#one());
    return found;
  }
  #one() {
    if (this.#follows("not")) return new Not(this.#one());
    if (!this.#follows("(")) return new Tag(this.#words.pop());
    const found = this.#any();
    this.#follows(")");
    return found;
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
