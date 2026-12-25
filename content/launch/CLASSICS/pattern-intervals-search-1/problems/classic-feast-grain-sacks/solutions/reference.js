const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// grain[i] is the sack of house i. Return the smallest possible heaviest sack.
function smallestLimit(n, k, grain) {
  let low = grain[0], high = grain[0];
  for (const x of grain) {
    low = Math.min(low, x);
    high = Math.max(high, x);
  }
  while (low < high) {
    const mid = (low + high) >> 1;
    let taken = 0;
    for (let i = 0; i < n; i++) {
      if (grain[i] <= mid) { taken++; i++; }
    }
    if (taken >= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

const n = data[0], k = data[1];
console.log(smallestLimit(n, k, data.slice(2, n + 2)));
