const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest possible smallest quality.
function bestWorstQuality(k, a) {
  let low = 0;
  let high = Math.floor(a.reduce((s, x) => s + x, 0) / k);
  while (low < high) {
    const target = Math.floor((low + high + 1) / 2);
    let batches = 0;
    let total = 0;
    let peak = 0;
    for (const x of a) {
      total += x;
      if (x > peak) peak = x;
      if (total - peak >= target) {
        batches++;
        total = 0;
        peak = 0;
      }
    }
    if (batches >= k) low = target;
    else high = target - 1;
  }
  return low;
}

console.log(bestWorstQuality(data[1], data.slice(2)));
