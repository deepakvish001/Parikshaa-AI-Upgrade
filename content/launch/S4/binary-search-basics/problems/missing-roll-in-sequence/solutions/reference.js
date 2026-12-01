const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Places are 1-based: a[1..n], a[0] is unused.
const a = new Array(n + 1);
a[0] = 0;
for (let i = 1; i <= n; i++) a[i] = Number(data[i]);
// Find the first place with a[i] != i; if none, the missing number is n + 1.
let lo = 1, hi = n, ans = n + 1;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (a[mid] !== mid) {
    ans = mid;
    hi = mid - 1;
  } else {
    lo = mid + 1;
  }
}
process.stdout.write(ans + "\n");
