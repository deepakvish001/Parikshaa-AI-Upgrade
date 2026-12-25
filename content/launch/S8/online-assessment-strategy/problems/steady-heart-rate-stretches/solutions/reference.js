const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return how many stretches of at least m readings have max - min <= d.
function calmStretches(a, d, m) {
  const high = [], low = [];
  let hf = 0, lf = 0, left = 0, total = 0;
  for (let right = 0; right < a.length; right++) {
    const x = a[right];
    while (high.length > hf && a[high[high.length - 1]] <= x) high.pop();
    high.push(right);
    while (low.length > lf && a[low[low.length - 1]] >= x) low.pop();
    low.push(right);
    while (a[high[hf]] - a[low[lf]] > d) {
      left++;
      if (high[hf] < left) hf++;
      if (low[lf] < left) lf++;
    }
    total += Math.max(0, right - left + 2 - m);
  }
  return total;
}

console.log(String(calmStretches(data.slice(3), data[1], data[2])));
