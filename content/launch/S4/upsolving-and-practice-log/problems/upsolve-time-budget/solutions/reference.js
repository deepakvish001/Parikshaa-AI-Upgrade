const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const t = new Float64Array(n);
for (let i = 0; i < n; i++) t[i] = data[pos++];
t.sort();   // a typed array sorts by number: shortest problems first
// pre[k] = time of the k shortest problems; totals stay below 2^53, so plain numbers are exact
const pre = new Float64Array(n + 1);
for (let k = 1; k <= n; k++) pre[k] = pre[k - 1] + t[k - 1];
const out = [];
for (let j = 0; j < q; j++) {
  const b = data[pos++];
  let lo = 0, hi = n, ans = -1;   // last k with pre[k] <= b
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (pre[mid] <= b) { ans = mid; lo = mid + 1; } else hi = mid - 1;
  }
  out.push(ans + " " + pre[ans]);
}
process.stdout.write(out.join("\n") + "\n");
