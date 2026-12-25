const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function daysNeeded(a, limit) {
  let days = 1;
  let total = 0;
  let top = 0;
  for (const x of a) {
    total += x;
    if (x > top) top = x;
    if (total - top > limit) {
      days++;
      total = x;
      top = x;
    }
  }
  return days;
}

// a[0..n-1] are the walking times. Return the smallest daily limit T.
function minLimit(n, d, a) {
  let lo = 0;
  let hi = 0;
  for (const x of a) hi += x;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (daysNeeded(a, mid) <= d) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

const n = data[0];
const d = data[1];
console.log(String(minLimit(n, d, data.slice(2, n + 2))));
