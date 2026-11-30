const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return an array [lo, hi]: the smallest and the largest reading in a.
// Find both in one walk.
function coldestAndHottest(a) {
  let lo = 0;
  let hi = 0;
  // TODO: your code here
  return [lo, hi];
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const [lo, hi] = coldestAndHottest(a);
process.stdout.write(lo + " " + hi + "\n");
