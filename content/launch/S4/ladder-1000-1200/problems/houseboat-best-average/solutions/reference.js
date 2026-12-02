const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
// Prefix sums stay under 2 * 10^14 and m * i under 2 * 10^14 too: exact in a JS number (2^53).
const P = new Array(n + 1);
P[0] = 0;
let lo = Infinity, hi = -Infinity;
for (let i = 1; i <= n; i++) {
  const x = Number(data[1 + i]);
  P[i] = P[i - 1] + x;
  if (x < lo) lo = x;
  if (x > hi) hi = x;
}
function reachable(m) {
  let low = Infinity;
  for (let i = k; i <= n; i++) {
    const j = i - k;
    const qj = P[j] - m * j;
    if (qj < low) low = qj;
    if (P[i] - m * i >= low) return true;
  }
  return false;
}
let ans = lo;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (reachable(mid)) {
    ans = mid;
    lo = mid + 1;
  } else {
    hi = mid - 1;
  }
}
process.stdout.write(ans + "\n");
