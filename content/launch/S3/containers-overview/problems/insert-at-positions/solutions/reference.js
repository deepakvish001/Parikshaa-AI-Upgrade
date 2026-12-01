// A JS array is a list: splice(i, 0, x) inserts x at index i and shifts the rest right, O(size).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const line = [];
for (let i = 0; i < q; i++) {
  const p = Number(data[1 + 2 * i]);
  const x = Number(data[2 + 2 * i]);
  line.splice(p - 1, 0, x);
}
process.stdout.write(line.join(" ") + "\n");
