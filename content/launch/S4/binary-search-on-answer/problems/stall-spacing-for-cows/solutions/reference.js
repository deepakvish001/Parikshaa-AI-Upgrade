const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], c = data[1];
// Positions are at most 10^9, so plain Numbers are exact.
const x = Float64Array.from(data.slice(2, 2 + n)).sort();

// Greedy check: first cow in the first stall, each next cow in the first stall at least d after the last.
function cowsThatFit(d) {
  let placed = 1, last = x[0];
  for (let i = 1; i < n; i++) {
    if (x[i] - last >= d) {
      placed++;
      last = x[i];
      if (placed === c) break;
    }
  }
  return placed;
}

// Last true: the largest d for which c cows fit. d = 0 always works.
let lo = 0, hi = Math.floor((x[n - 1] - x[0]) / (c - 1)), ans = 0;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (cowsThatFit(mid) >= c) {
    ans = mid;
    lo = mid + 1;
  } else {
    hi = mid - 1;
  }
}
process.stdout.write(ans + "\n");
