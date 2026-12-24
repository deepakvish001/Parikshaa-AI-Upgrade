const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The largest number of pots with at most one cool-down.
function mostPots(n, s) {
  const place = (ends, x) => {
    let lo = 0, hi = ends.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ends[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    ends[lo] = x;
  };
  const after = new Array(n + 1).fill(0);
  let ends = [];
  for (let i = n - 1; i >= 0; i--) {
    place(ends, -s[i]);
    after[i] = ends.length;
  }
  ends = [];
  let best = after[0];
  for (let i = 0; i < n; i++) {
    place(ends, s[i]);
    best = Math.max(best, ends.length + after[i + 1]);
  }
  return best;
}

console.log(mostPots(data[0], data.slice(1)));
