const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest height of the rotated sorted list.
function lowestFlag(height) {
  let lo = 0;
  let hi = height.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (height[mid] > height[hi]) lo = mid + 1;
    else if (height[mid] < height[hi]) hi = mid;
    else hi--;
  }
  return height[lo];
}

console.log(lowestFlag(data.slice(1)));
