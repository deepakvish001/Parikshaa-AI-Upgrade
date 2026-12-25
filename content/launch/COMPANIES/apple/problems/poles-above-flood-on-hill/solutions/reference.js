const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [first, last] for each level; positions start from 1.
function dryPoles(heights, levels) {
  let low = 0;
  let high = heights.length - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (heights[mid] < heights[mid + 1]) low = mid + 1;
    else high = mid;
  }
  const peak = low;
  return levels.map((w) => {
    if (heights[peak] <= w) return [0, 0];
    let lo = 0;
    let hi = peak;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (heights[mid] > w) hi = mid;
      else lo = mid + 1;
    }
    const first = lo;
    lo = peak;
    hi = heights.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (heights[mid] > w) lo = mid;
      else hi = mid - 1;
    }
    return [first + 1, lo + 1];
  });
}

const [n, q] = data;
const heights = data.slice(2, 2 + n);
const levels = data.slice(2 + n, 2 + n + q);
console.log(dryPoles(heights, levels).map((p) => p.join(" ")).join("\n"));
