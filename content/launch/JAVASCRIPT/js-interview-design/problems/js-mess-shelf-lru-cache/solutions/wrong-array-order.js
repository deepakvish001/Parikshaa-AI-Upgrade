const lines = require("fs").readFileSync(0, "utf8").split("\n");

class ShelfCache {
  constructor(cap) {
    this.cap = cap;
    this.used = 0;
    this.jars = [];
  }
  get(name) {
    const jar = this.jars.find((j) => j.name === name);
    if (!jar) return -1;
    this.jars = this.jars.filter((j) => j !== jar);
    this.jars.push(jar);
    return jar.value;
  }
  peek(name) {
    const jar = this.jars.find((j) => j.name === name);
    return jar ? jar.value : -1;
  }
  put(name, value, size) {
    const old = this.jars.find((j) => j.name === name);
    if (old) {
      this.used -= old.size;
      this.jars = this.jars.filter((j) => j !== old);
    }
    const gone = [];
    if (size > this.cap) return gone;
    while (this.used + size > this.cap) {
      const jar = this.jars.shift();
      this.used -= jar.size;
      gone.push(jar.name);
    }
    this.jars.push({ name, value, size });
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
