// Sort a typed array (numeric order), then count v as upperBound(v) - lowerBound(v).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const q = data[1];
const a = Int32Array.from(data.slice(2, 2 + n)).sort();
function bound(v, strict) {
  let lo = 0;
  let hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < v || (strict && a[mid] === v)) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
const out = [];
let pos = 2 + n;
for (let j = 0; j < q; j++) {
  const x = data[pos];
  const y = data[pos + 1];
  pos += 2;
  const cx = bound(x, true) - bound(x, false);
  const cy = bound(y, true) - bound(y, false);
  out.push(cx + cy + (cx > cy ? " YES" : " NO"));
}
process.stdout.write(out.join("\n") + "\n");
