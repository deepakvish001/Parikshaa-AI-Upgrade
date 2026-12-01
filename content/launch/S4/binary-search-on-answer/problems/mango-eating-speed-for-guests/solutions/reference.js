const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), h = Number(data[1]);
const a = new Array(n);
let top = 0;
for (let i = 0; i < n; i++) {
  a[i] = Number(data[2 + i]);
  if (a[i] > top) top = a[i];
}
// Hours to peel every crate at speed s: a crate of x mangoes takes ceil(x / s) hours.
// The total stays under 5 * 10^13 + 10^9, exact in a JavaScript number (2^53); we stop once it passes h.
function hoursAt(s) {
  let total = 0;
  for (let i = 0; i < n; i++) {
    total += Math.floor((a[i] + s - 1) / s);
    if (total > h) return total;
  }
  return total;
}
// Decision: can every crate be peeled in h hours at speed s? If s works, s + 1 works too.
// lo = 1 is the slowest speed; hi = max(a) always works (1 hour per crate, and n <= h).
let lo = 1, hi = top, ans = top;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (hoursAt(mid) <= h) {
    ans = mid;
    hi = mid - 1;
  } else {
    lo = mid + 1;
  }
}
process.stdout.write(ans + "\n");
