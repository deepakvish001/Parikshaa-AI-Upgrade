const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function remainders(part, m) {
  const sums = new Float64Array(2 ** part.length);
  let size = 1;
  for (const p of part) {
    for (let j = 0; j < size; j++) sums[size + j] = (sums[j] + p) % m;
    size *= 2;
  }
  return sums;
}

// Return the largest value of (sum of a chosen set) modulo m.
function bestReading(power, m) {
  const half = power.length >> 1;
  const first = remainders(power.slice(0, half), m);
  const second = remainders(power.slice(half), m).sort();
  let best = 0;
  for (const a of first) {
    let low = 0, high = second.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (second[mid] < m - a) low = mid + 1;
      else high = mid;
    }
    best = Math.max(best, a + second[low - 1]);
  }
  return best;
}

console.log(String(bestReading(data.slice(2), data[1])));
