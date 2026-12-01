const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const L = data.slice(2, 2 + n);
// Counts stay below 10^14 + 10^9, far under 2^53, so plain numbers are exact.
function piecesUpTo(x) {
  let cnt = 0;
  for (let i = 0; i < n; i++) {
    cnt += Math.floor(L[i] / x);
    if (cnt >= k) return cnt;
  }
  return cnt;
}
let longest = 0;
for (let i = 0; i < n; i++) if (L[i] > longest) longest = L[i];
// "last true": the largest x with piecesUpTo(x) >= k
let lo = 1, hi = longest, ans = 0;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (piecesUpTo(mid) >= k) {
    ans = mid;
    lo = mid + 1;
  } else {
    hi = mid - 1;
  }
}
process.stdout.write(ans + "\n");
