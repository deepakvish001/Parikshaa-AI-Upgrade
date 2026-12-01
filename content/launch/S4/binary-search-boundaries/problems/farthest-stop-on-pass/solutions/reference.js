const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
// p[i] = fare from stop 1 to stop i. Every total stays below about 1.2 * 10^15 < 2^53, so plain numbers are exact.
const p = new Float64Array(n + 1);
for (let i = 2; i <= n; i++) p[i] = p[i - 1] + data[pos++];
const out = [];
for (let k = 0; k < q; k++) {
  const l = data[pos++], b = data[pos++];
  const lim = p[l] + b;
  // last true on r in l..n: p[r] <= lim
  let lo = l, hi = n, ans = l;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (p[mid] <= lim) { ans = mid; lo = mid + 1; }
    else hi = mid - 1;
  }
  out.push(ans);
}
process.stdout.write(out.join("\n") + "\n");
