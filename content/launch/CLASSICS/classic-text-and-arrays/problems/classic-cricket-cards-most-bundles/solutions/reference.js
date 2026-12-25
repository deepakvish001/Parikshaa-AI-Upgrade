const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest number of bundles.
function mostBundles(runs, n) {
  const low = new Array(n + 1).fill(1000000000);
  for (let i = n - 1; i >= 0; i--) low[i] = Math.min(low[i + 1], runs[i]);
  let high = 0, total = 0;
  for (let i = 0; i < n; i++) {
    high = Math.max(high, runs[i]);
    if (high <= low[i + 1]) total++;
  }
  return total;
}

console.log(mostBundles(data.slice(1), data[0]));
