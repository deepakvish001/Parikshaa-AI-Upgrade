const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const rating = new Int32Array(n + 2);   // rating[1..n]
for (let i = 1; i <= n; i++) rating[i] = data[pos++];
const sufmin = new Int32Array(n + 2);   // min(rating[i..n]), never decreases as i grows
sufmin[n] = rating[n];
for (let i = n - 1; i >= 1; i--) sufmin[i] = Math.min(rating[i], sufmin[i + 1]);
const out = [];
for (let k = 0; k < q; k++) {
  const t = data[pos++];
  let lo = 1, hi = n, ans = -1;   // first i with sufmin[i] >= t
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (sufmin[mid] >= t) { ans = mid; hi = mid - 1; } else lo = mid + 1;
  }
  out.push(ans);
}
process.stdout.write(out.join("\n") + "\n");
