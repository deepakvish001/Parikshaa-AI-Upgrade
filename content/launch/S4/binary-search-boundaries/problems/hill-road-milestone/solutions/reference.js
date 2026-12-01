const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const h = data.slice(pos, pos + n);
pos += n;
// The top p: the first i in 0..n-2 with h[i] > h[i + 1], or n - 1.
let lo = 0, hi = n - 2, p = n - 1;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (h[mid] > h[mid + 1]) {
    p = mid;
    hi = mid - 1;
  } else {
    lo = mid + 1;
  }
}
const out = [];
for (let k = 0; k < q; k++) {
  const x = data[pos++];
  const res = [];
  lo = 0;
  hi = p;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (h[mid] === x) {
      res.push(mid + 1);
      break;
    }
    if (h[mid] < x) lo = mid + 1;
    else hi = mid - 1;
  }
  lo = p + 1;
  hi = n - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (h[mid] === x) {
      res.push(mid + 1);
      break;
    }
    if (h[mid] > x) lo = mid + 1;
    else hi = mid - 1;
  }
  out.push(res.length ? res.join(" ") : "-1");
}
process.stdout.write(out.join("\n") + "\n");
