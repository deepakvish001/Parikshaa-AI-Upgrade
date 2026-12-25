const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest total fine.
function leastFine(n, k, fine) {
  const order = Float64Array.from(fine).sort();
  const total = new Float64Array(n + 1);
  let best = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) total[i + 1] = total[i] + order[i];
  for (let j = 0; j <= n; j++) best[j] = j * total[j];
  for (let used = 2; used <= k; used++) {
    const now = new Float64Array(n + 1);
    const layer = (lo, hi, left, right) => {
      if (lo > hi) return;
      const mid = (lo + hi) >> 1;
      let value = Infinity;
      let cut = left;
      for (let i = left; i <= right && i <= mid; i++) {
        const c = best[i] + (mid - i) * (total[mid] - total[i]);
        if (c < value) {
          value = c;
          cut = i;
        }
      }
      now[mid] = value;
      layer(lo, mid - 1, left, cut);
      layer(mid + 1, hi, cut, right);
    };
    layer(0, n, 0, n);
    best = now;
  }
  return best[n];
}

console.log(String(leastFine(data[0], data[1], data.slice(2))));
