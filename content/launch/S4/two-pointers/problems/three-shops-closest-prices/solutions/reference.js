const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1], p = data[2];
const a = data.slice(3, 3 + n);
const b = data.slice(3 + n, 3 + n + m);
const c = data.slice(3 + n + m, 3 + n + m + p);
let i = 0, j = 0, k = 0;
let best = -1;   // the smallest gap seen so far; -1 means none yet
let pick = [0, 0, 0];
for (;;) {
  const lo = Math.min(a[i], b[j], c[k]);
  const gap = Math.max(a[i], b[j], c[k]) - lo;
  // strictly smaller only: the first triple with the best gap is also the cheapest one
  if (best < 0 || gap < best) {
    best = gap;
    pick = [a[i], b[j], c[k]];
  }
  // move the pointer at the smallest price; stop when that shop has no next price
  if (a[i] === lo) {
    if (++i === n) break;
  } else if (b[j] === lo) {
    if (++j === m) break;
  } else {
    if (++k === p) break;
  }
}
process.stdout.write(best + "\n" + pick.join(" ") + "\n");
