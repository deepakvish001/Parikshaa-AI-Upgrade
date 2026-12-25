const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Write the class ShelfCache here.
class ShelfCache {
  constructor(cap) {}
  get(name) {}
  peek(name) {}
  put(name, value, size) { return []; }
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
