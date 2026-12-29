class Page {
  constructor(items, version, last) {
    this.items = items;
    this.version = version;
    this.last = last;
  }
}

class Source {
  fetch(number) {
    throw new Error("write fetch in your class");
  }
}

class CatalogueWalk {
  #source;
  #left;
  #given = ""; // the last item given; every name is after ""
  #items;
  #place;
  #number;
  #version;
  #last;
  #changed;
  constructor(source, limit) {
    this.#source = source;
    this.#left = limit;
    this.#startReading();
  }
  #startReading() {
    this.#items = [];
    this.#place = 0;
    this.#number = 0;
    this.#last = false;
    this.#changed = false;
  }
  #readPage() {
    const page = this.#source.fetch(++this.#number);
    if (this.#number === 1) this.#version = page.version;
    if (page.version !== this.#version) {
      this.#changed = true;
      return;
    }
    this.#items = page.items.filter((item) => item > this.#given);
    this.#place = 0;
    this.#last = page.last;
  }
  #find() {
    while (this.#place === this.#items.length && !this.#last && !this.#changed) this.#readPage();
    return this.#place < this.#items.length;
  }
  peek() {
    if (this.#left === 0) return "end";
    if (this.#find()) return this.#items[this.#place];
    return this.#changed ? "changed" : "end";
  }
  next() {
    if (this.#left === 0 || !this.#find()) return this.peek();
    this.#left--;
    this.#given = this.#items[this.#place++];
    return this.#given;
  }
  resume() {
    if (!this.#changed) return false;
    this.#startReading();
    return true;
  }
}

class Catalogue {
  #source;
  constructor(source) {
    this.#source = source;
  }
  walk(limit) {
    return new CatalogueWalk(this.#source, limit);
  }
}

// ---- The program around your classes. ----
class ShopSource extends Source {
  constructor(size) {
    super();
    this.size = size;
    this.names = [];
    this.version = 1;
    this.asked = [];
  }
  put(item) {
    if (this.names.includes(item)) return;
    this.names.push(item);
    this.names.sort();
    this.version++;
  }
  drop(item) {
    if (!this.names.includes(item)) return;
    this.names.splice(this.names.indexOf(item), 1);
    this.version++;
  }
  fetch(number) {
    this.asked.push(number);
    const end = number * this.size;
    return new Page(this.names.slice(end - this.size, end), this.version, end >= this.names.length);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const walks = new Map();
let source, catalogue;
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "open") {
    source = new ShopSource(Number(a));
    catalogue = new Catalogue(source);
    walks.clear();
  } else if (name === "put") source.put(a);
  else if (name === "drop") source.drop(a);
  else if (name === "walk") walks.set(a, catalogue.walk(Number(b)));
  else if (name === "peek") out.push(walks.get(a).peek());
  else if (name === "next") out.push(Array.from({ length: Number(b) }, () => walks.get(a).next()).join(" "));
  else if (name === "resume") out.push(walks.get(a).resume() ? "yes" : "no");
  else {
    out.push(source.asked.join(" ") || "-");
    source.asked = [];
  }
}
console.log(out.join("\n"));
