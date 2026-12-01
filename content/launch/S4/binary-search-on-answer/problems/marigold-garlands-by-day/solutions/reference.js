const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1], k = data[2];
const b = data.slice(3, 3 + n);
// m * k is at most 10^11, far below 2^53, so a plain Number holds it exactly.

// Greedy check: count garlands of k neighbouring open flowers, a new run after each garland.
function garlandsBy(day) {
  let made = 0, run = 0;
  for (let i = 0; i < n; i++) {
    if (b[i] <= day) {
      run++;
      if (run === k) {
        made++;
        run = 0;
        if (made === m) break;
      }
    } else {
      run = 0;
    }
  }
  return made;
}

if (m * k > n) {
  process.stdout.write("-1\n");
} else {
  // First true: the smallest day on which m garlands can be made.
  let lo = Infinity, hi = -Infinity;
  for (const v of b) {
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }
  let ans = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (garlandsBy(mid) >= m) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  process.stdout.write(ans + "\n");
}
