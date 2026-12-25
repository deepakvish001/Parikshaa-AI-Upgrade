const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function longestNight(s, k) {
  let big = 0, hi = 0;
  for (const x of s) {
    big = Math.max(big, x);
    hi += x;
  }
  let lo = 2 * big;
  hi += big;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let used = 1, total = 0, top = 0;
    for (const x of s) {
      if (total + x + Math.max(top, x) > mid) {
        used++;
        total = 0;
        top = 0;
      }
      total += x;
      top = Math.max(top, x);
    }
    if (used <= k) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

console.log(String(longestNight(data.slice(2), data[1])));
