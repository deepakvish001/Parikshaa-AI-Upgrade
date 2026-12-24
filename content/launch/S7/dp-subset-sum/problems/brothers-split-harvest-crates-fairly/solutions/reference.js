const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest difference between the two shares.
function smallestGap(n, w) {
  const total = w.reduce((a, b) => a + b, 0);
  const half = Math.floor(total / 2);
  const can = new Uint8Array(half + 1);
  can[0] = 1;
  for (const x of w) {
    for (let s = half; s >= x; s--) {
      if (can[s - x]) can[s] = 1;
    }
  }
  let best = half;
  while (!can[best]) best--;
  return total - 2 * best;
}

console.log(smallestGap(data[0], data.slice(1)));
