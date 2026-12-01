// JavaScript has no lower_bound either: 2 hand-written binary searches. Values are at most
// 10^9, far below 2^53, so Number holds them exactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], q = data[1];
const a = data.slice(2, 2 + n);
function bound(x, strict) {
  let lo = 0, hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x || (strict && a[mid] === x)) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
const out = [];
for (let j = 0; j < q; j++) {
  const x = data[2 + n + j];
  out.push(String(bound(x, true) - bound(x, false)));
}
process.stdout.write(out.join("\n") + "\n");
