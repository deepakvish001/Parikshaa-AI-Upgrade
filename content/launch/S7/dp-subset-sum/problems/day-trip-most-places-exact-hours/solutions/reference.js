const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the most places whose times add up to exactly t, or -1.
function mostPlaces(n, t, d) {
  const best = new Int32Array(t + 1).fill(-1);
  best[0] = 0;
  for (const x of d) {
    for (let s = t; s >= x; s--) {
      if (best[s - x] >= 0 && best[s - x] + 1 > best[s]) best[s] = best[s - x] + 1;
    }
  }
  return best[t];
}

console.log(mostPlaces(data[0], data[1], data.slice(2)));
