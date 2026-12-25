const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const edges = new Set();
let used = 0;
let limit = 0;

function ask(a, b) {
  if (++used > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  return edges.has(a * 100000 + b);
}

function findKingpin(n) {
  // TODO: your code here
  return -1;
}

const n = data[0];
const m = data[1];
for (let i = 0; i < m; i++) edges.add(data[2 + 2 * i] * 100000 + data[3 + 2 * i]);
limit = 3 * (n - 1) - (31 - Math.clz32(n));
console.log(findKingpin(n));
