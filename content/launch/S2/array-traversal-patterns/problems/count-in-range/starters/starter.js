const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return how many entries x of a satisfy lo <= x <= hi.
function countInRange(a, lo, hi) {
  let count = 0;
  // TODO: your code here
  return count;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const lo = Number(data[1 + n]);
const hi = Number(data[2 + n]);
process.stdout.write(countInRange(a, lo, hi) + "\n");
