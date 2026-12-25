const lines = require("fs").readFileSync(0, "utf8").split("\n");

class ShelfCache {
  constructor(cap) {
    this.cap = cap;
    this.used = 0;
    this.jars = new Map();
  }
  get(name) {
    const jar = this.jars.get(name);
    if (!jar) return -1;
    this.jars.delete(name);
    this.jars.set(name, jar);
    return jar.value;
  }
  peek(name) {
    const jar = this.jars.get(name);
    return jar ? jar.value : -1;
  }
  put(name, value, size) {
    if (size > this.cap) return [];
    const old = this.jars.get(name);
    if (old) {
      this.used -= old.size;
      this.jars.delete(name);
    }
    const gone = [];
    if (size > this.cap) return gone;
    while (this.used + size > this.cap) {
      const [first, jar] = this.jars.entries().next().value;
      this.jars.delete(first);
      this.used -= jar.size;
      gone.push(first);
    }
    this.jars.set(name, { value, size });
    this.used += size;
    return gone;
  }
}

const q = Number(lines[0]);
const shelves = lines[1].split(" ").map((cap) => new ShelfCache(Number(cap)));
const out = [];
for (let i = 0; i < q; i++) {
  const [op, s, name, value, size] = lines[2 + i].split(" ");
  const shelf = shelves[Number(s) - 1];
  if (op === "put") out.push(shelf.put(name, Number(value), Number(size)).join(" ") || "-");
  else out.push(String(shelf[op](name)));
}
console.log(out.join("\n"));
