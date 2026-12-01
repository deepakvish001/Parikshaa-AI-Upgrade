const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One walk, two answers, returned together as [lo, hi].
// Both start at box 0, a real reading.
function coldestAndHottest(a) {
  let lo = a[0];
  let hi = a[0];
  for (let i = 1; i < a.length; i++) {
    if (a[i] < lo) lo = a[i];
    if (a[i] > hi) hi = a[i];
  }
  return [lo, hi];
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const [lo, hi] = coldestAndHottest(a);
process.stdout.write(lo + " " + hi + "\n");
