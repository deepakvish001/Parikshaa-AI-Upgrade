// JavaScript has no next_permutation: find the pivot, swap it with the rightmost bigger
// code, then reverse the suffix. Codes are at most 10^6, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
function reverse(lo, hi) {
  while (lo < hi) {
    const t = a[lo];
    a[lo++] = a[hi];
    a[hi--] = t;
  }
}
let moved = true;
let i = n - 2;
while (i >= 0 && a[i] >= a[i + 1]) i--;
if (i < 0) {
  reverse(0, n - 1);
  moved = false;
} else {
  let j = n - 1;
  while (a[j] <= a[i]) j--;
  const t = a[i];
  a[i] = a[j];
  a[j] = t;
  reverse(i + 1, n - 1);
}
process.stdout.write(a.join(" ") + "\n" + (moved ? "" : "WRAPPED\n"));
