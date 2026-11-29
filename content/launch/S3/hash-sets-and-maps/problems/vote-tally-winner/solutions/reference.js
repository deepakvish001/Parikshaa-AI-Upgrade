// A Map from name to count. JavaScript compares strings with < letter by letter, the same
// order as C++ and Java for lowercase names.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const count = new Map();
for (let i = 1; i <= n; i++) count.set(data[i], (count.get(data[i]) || 0) + 1);
let best = null;
let bestC = 0;
for (const [name, c] of count) {
  if (c > bestC || (c === bestC && name < best)) {
    best = name;
    bestC = c;
  }
}
process.stdout.write(best + " " + bestC + "\n");
