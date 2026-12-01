const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
// licence number -> how many times it is in the window; only counts >= 1 are kept
const cnt = new Map();
let good = 0;
for (let i = 0; i < n; i++) {
  cnt.set(a[i], (cnt.get(a[i]) || 0) + 1);
  if (i >= k) {
    const y = a[i - k];
    const c = cnt.get(y) - 1;
    if (c === 0) cnt.delete(y);
    else cnt.set(y, c);
  }
  if (i >= k - 1 && cnt.size === k) good++;
}
process.stdout.write(good + "\n");
