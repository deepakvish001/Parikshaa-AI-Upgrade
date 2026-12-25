const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest number of parcels that can have the same weight.
function mostEqual(w, k) {
  const sorted = Int32Array.from(w).sort();
  let left = 0;
  let total = 0;
  let best = 0;
  for (let right = 0; right < sorted.length; right++) {
    total += sorted[right];
    while (sorted[right] * (right - left + 1) - total > k) {
      total -= sorted[left];
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

console.log(mostEqual(data.slice(2), data[1]));
