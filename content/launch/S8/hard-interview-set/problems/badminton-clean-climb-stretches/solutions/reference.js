const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countClimbs(r, L) {
  const low = [], high = [];
  const upper = (a, x) => {
    let lo = 0, hi = a.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] <= x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let total = 0;
  for (let j = 0; j < r.length; j++) {
    while (high.length && r[high[high.length - 1]] < r[j]) high.pop();
    const wall = high.length ? high[high.length - 1] : -1;
    while (low.length && r[low[low.length - 1]] >= r[j]) low.pop();
    total += Math.max(0, upper(low, j - L + 1) - upper(low, wall));
    low.push(j);
    high.push(j);
  }
  return total;
}

console.log(countClimbs(data.slice(2), data[1]));
