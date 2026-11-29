// JavaScript has no TreeMap. starts is the sorted array of block starts and ends[i] the end of
// the block that starts at starts[i]. upperBound(l) is the first block that starts after l; the
// block before it is the only earlier block that can reach l. Every value stays below
// 4 * 10^9 + 2, far below 2^53, so plain Numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const starts = [];
const ends = [];
function upperBound(x) {
  let lo = 0;
  let hi = starts.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (starts[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
let total = 0;
const out = [];
for (let t = 0; t < n; t++) {
  let l = Number(data[1 + 2 * t]);
  let r = Number(data[2 + 2 * t]);
  let i = upperBound(l);
  if (i > 0 && ends[i - 1] >= l - 1) i--;
  let j = i;
  while (j < starts.length && starts[j] <= r + 1) {
    l = Math.min(l, starts[j]);
    r = Math.max(r, ends[j]);
    total -= ends[j] - starts[j] + 1;
    j++;
  }
  starts.splice(i, j - i, l);
  ends.splice(i, j - i, r);
  total += r - l + 1;
  out.push(starts.length + " " + total);
}
process.stdout.write(out.join("\n") + "\n");
