const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);
pos += n;
// The turn t: just after the only drop a[i - 1] > a[i], or 0 when there is none.
let t = 0;
for (let i = 1; i < n; i++) {
  if (a[i - 1] > a[i]) {
    t = i;
    break;
  }
}
const out = [];
for (let k = 0; k < q; k++) {
  const x = data[pos++];
  let lo, hi;
  if (t > 0 && x >= a[0]) {
    lo = 0;
    hi = t - 1;
  } else {
    lo = t;
    hi = n - 1;
  }
  let found = false;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] === x) {
      found = true;
      break;
    }
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
  }
  out.push(found ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
