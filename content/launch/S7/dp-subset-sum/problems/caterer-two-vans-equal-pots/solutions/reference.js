const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest difference when the pot counts differ by at most 1.
function vanGap(n, w) {
  const half = Math.floor(n / 2);
  const total = w.reduce((a, b) => a + b, 0);
  const can = [];
  for (let k = 0; k <= half; k++) can.push(new Uint8Array(total + 1));
  can[0][0] = 1;
  let seen = 0;
  for (let i = 0; i < n; i++) {
    const x = w[i];
    seen += x;
    for (let k = Math.min(i + 1, half); k > 0; k--) {
      const to = can[k];
      const from = can[k - 1];
      for (let s = seen; s >= x; s--) to[s] |= from[s - x];
    }
  }
  let best = total;
  for (let s = 0; s <= total; s++) {
    if (can[half][s]) best = Math.min(best, Math.abs(total - 2 * s));
  }
  return best;
}

console.log(vanGap(data[0], data.slice(1)));
