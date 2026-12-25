const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// height[i] is the height of stone i + 1. Return the number (from 1) of any lookout stone.
function peakStone(n, height) {
  let low = 0, high = n - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (height[mid] < height[mid + 1]) low = mid + 1;
    else high = mid;
  }
  return low + 1;
}

const n = data[0];
console.log(peakStone(n, data.slice(1, n + 1)));
