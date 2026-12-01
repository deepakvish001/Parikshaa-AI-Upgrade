const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const a = data.slice(2, 2 + n);
// k <= 10^14 and every count stays below k + 10^9, far under 2^53: plain numbers are exact.
function splitsNeededUpTo(x) {
  let need = 0;
  for (let i = 0; i < n; i++) {
    need += Math.floor((a[i] - 1) / x);
    if (need > k) return need;
  }
  return need;
}
let biggest = 0;
for (let i = 0; i < n; i++) if (a[i] > biggest) biggest = a[i];
// "first true": the smallest x with splitsNeededUpTo(x) <= k
let lo = 1, hi = biggest, ans = biggest;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (splitsNeededUpTo(mid) <= k) {
    ans = mid;
    hi = mid - 1;
  } else {
    lo = mid + 1;
  }
}
process.stdout.write(ans + "\n");
