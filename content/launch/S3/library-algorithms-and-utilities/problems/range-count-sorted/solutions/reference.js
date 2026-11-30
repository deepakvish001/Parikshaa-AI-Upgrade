// Sort once, then 2 binary searches per query. Every amount fits in an Int32Array
// (|v| <= 2 * 10^9 < 2^31), and a typed array sorts by numeric value, not as text.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const q = data[1];
const vals = Int32Array.from(data.slice(2, 2 + n)).sort();
function firstAtLeast(x) {
  let lo = 0;
  let hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (vals[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
function firstAbove(x) {
  let lo = 0;
  let hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (vals[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
const out = [];
let pos = 2 + n;
for (let j = 0; j < q; j++) {
  const l = data[pos];
  const r = data[pos + 1];
  pos += 2;
  out.push(firstAbove(r) - firstAtLeast(l));
}
process.stdout.write(out.join("\n") + "\n");
