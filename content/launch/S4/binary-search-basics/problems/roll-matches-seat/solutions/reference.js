const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Seats are 1-based: a[1..n], a[0] is unused.
const a = new Array(n + 1);
a[0] = 0;
for (let i = 1; i <= n; i++) a[i] = Number(data[i]);
// a[i] - i never goes down. Find the first seat with a[i] - i >= 0 in [lo, hi].
let lo = 1, hi = n, ans = -1;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (a[mid] - mid >= 0) {
    ans = mid;
    hi = mid - 1;
  } else {
    lo = mid + 1;
  }
}
if (ans !== -1 && a[ans] !== ans) ans = -1;
process.stdout.write(ans + "\n");
