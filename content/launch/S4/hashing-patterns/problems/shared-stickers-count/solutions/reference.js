const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]);
// left.get(x) = how many of Riya's stickers with id x are still unused.
const left = new Map();
for (let i = 0; i < n; i++) {
  const x = Number(data[2 + i]);
  left.set(x, (left.get(x) || 0) + 1);
}
let pages = 0;
for (let j = 0; j < m; j++) {
  const y = Number(data[2 + n + j]);
  const c = left.get(y) || 0;
  if (c > 0) {
    left.set(y, c - 1); // use 1 of Riya's copies
    pages++;
  }
}
process.stdout.write(pages + "\n");
