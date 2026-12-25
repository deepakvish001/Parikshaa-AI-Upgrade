const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w holds the weights in line order, k is the most trips allowed,
// h is the heaviest box the helper can carry.
function minCartLimit(w, k, h) {
  let low = 0;
  let high = 0;
  for (const x of w) {
    high += x;
    if (x > h) low = Math.max(low, x); // too heavy for the helper: it rides
  }
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let trips = 1;
    let total = 0;
    let top = 0;
    for (const x of w) {
      total += x;
      if (x <= h && x > top) top = x;
      if (total - top > mid) {
        trips++;
        total = x;
        top = x <= h ? x : 0;
      }
    }
    if (trips <= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

const k = data[1];
console.log(String(minCartLimit(data.slice(3), k, data[2])));
