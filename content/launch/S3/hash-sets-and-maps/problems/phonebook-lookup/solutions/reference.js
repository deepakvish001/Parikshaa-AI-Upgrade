// A Map from name to number. set() overwrites, so the latest number wins; get() of a missing
// name is undefined. Numbers stay strings: they are labels, not values to add.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const book = new Map();
for (let i = 0; i < n; i++) book.set(data[2 + 2 * i], data[3 + 2 * i]);
const out = [];
for (let j = 0; j < q; j++) {
  const num = book.get(data[2 + 2 * n + j]);
  out.push(num === undefined ? "NOT FOUND" : num);
}
process.stdout.write(out.join("\n") + "\n");
