const [n, m, k] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// n * m and k are at most 10^14, below 2^53, so plain Numbers are exact.
const r = Math.min(n, m), c = Math.max(n, m);   // loop over the short side

// How many cells are <= x: line i of the short side has min(c, floor(x / i)) of them. Stops at k.
function cellsUpto(x) {
  let total = 0;
  for (let i = 1; i <= r; i++) {
    const t = Math.floor(x / i);
    if (t === 0) break;
    total += t < c ? t : c;
    if (total >= k) break;
  }
  return total;
}

// First true: the smallest x with at least k cells <= x.
let lo = 1, hi = n * m, ans = hi;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (cellsUpto(mid) >= k) {
    ans = mid;
    hi = mid - 1;
  } else {
    lo = mid + 1;
  }
}
process.stdout.write(ans + "\n");
