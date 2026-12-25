const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of stretches whose sum is below 0.
function sinkingStretches(change) {
  const n = change.length + 1;
  let h = new Float64Array(n);
  let merged = new Float64Array(n);
  for (let i = 1; i < n; i++) h[i] = h[i - 1] + change[i - 1];
  let total = 0;
  for (let width = 1; width < n; width *= 2) {
    for (let low = 0; low < n; low += 2 * width) {
      const mid = Math.min(low + width, n);
      const high = Math.min(low + 2 * width, n);
      let i = low, j = mid, k = low;
      while (i < mid && j < high) {
        if (h[j] < h[i]) {
          total += mid - i;
          merged[k++] = h[j++];
        } else {
          merged[k++] = h[i++];
        }
      }
      while (i < mid) merged[k++] = h[i++];
      while (j < high) merged[k++] = h[j++];
    }
    [h, merged] = [merged, h];
  }
  return total;
}

console.log(String(sinkingStretches(data.slice(1))));
