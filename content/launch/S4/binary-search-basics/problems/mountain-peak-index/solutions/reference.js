const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Markers are 1-based: h[1..n], h[0] is unused.
const h = new Array(n + 1);
h[0] = 0;
for (let i = 1; i <= n; i++) h[i] = Number(data[i]);
// First marker i in 1..n-1 with h[i] > h[i + 1]; if none, the top is marker n.
let lo = 1, hi = n - 1, ans = n;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (h[mid] > h[mid + 1]) {
    ans = mid;
    hi = mid - 1;
  } else {
    lo = mid + 1;
  }
}
process.stdout.write(ans + "\n");
