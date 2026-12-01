const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);
pos += n;
const out = [];
for (let t = 0; t < q; t++) {
  const x = data[pos++], k = data[pos++];
  // first L in [0, n - k] with x - a[L] <= a[L + k] - x
  let lo = 0, hi = n - k;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (x - a[mid] <= a[mid + k] - x) hi = mid;
    else lo = mid + 1;
  }
  out.push(a.slice(lo, lo + k).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
