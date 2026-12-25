const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// baskets is sorted from small to large. Return the honour number h.
function hIndex(n, baskets) {
  let low = 0, high = n;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (baskets[mid] >= n - mid) high = mid;
    else low = mid + 1;
  }
  return n - low;
}

const n = data[0];
console.log(hIndex(n, data.slice(1, n + 1)));
