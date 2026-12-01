const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
// change i starts on day d[i] with the rate r[i]; days are strictly increasing
const d = new Int32Array(n), r = new Int32Array(n);
for (let i = 0; i < n; i++) {
  d[i] = data[pos++];
  r[i] = data[pos++];
}
const out = [];
for (let k = 0; k < q; k++) {
  const t = data[pos++];
  // last true: the last change whose day is <= t (idx = -1 if t is before every change)
  let lo = 0, hi = n - 1, idx = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (d[mid] <= t) {
      idx = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  out.push(idx >= 0 ? r[idx] : -1);
}
process.stdout.write(out.join("\n") + "\n");
