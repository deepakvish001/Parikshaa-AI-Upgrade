const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of clean rises.
function cleanRises(sold) {
  const high = [];
  const low = [];
  let total = 0;
  sold.forEach((x, j) => {
    while (high.length && sold[high[high.length - 1]] < x) high.pop();
    const limit = high.length ? high[high.length - 1] : -1;
    high.push(j);
    while (low.length && sold[low[low.length - 1]] >= x) low.pop();
    low.push(j);
    let from = 0;
    let to = low.length - 1;
    while (from < to) {
      const mid = (from + to) >> 1;
      if (low[mid] <= limit) from = mid + 1;
      else to = mid;
    }
    total += low.length - 1 - from;
  });
  return total;
}

console.log(cleanRises(data.slice(1)));
