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
  peek() {
    return "end"; // TODO
  }

  next() {
    return "end";
  }

  resume() {
    return false;
  }
}

class Catalogue {
  constructor(source) {} // TODO
  walk(limit) {
    return new CatalogueWalk();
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
