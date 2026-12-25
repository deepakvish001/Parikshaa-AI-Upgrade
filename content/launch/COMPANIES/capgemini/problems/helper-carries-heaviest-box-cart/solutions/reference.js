const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w holds the weights in line order, k is the most trips allowed.
function minCartLimit(w, k) {
  let low = 0;
  let high = 0;
  for (const x of w) high += x;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let trips = 1;
    let total = 0;
    let top = 0;
    for (const x of w) {
      total += x;
      if (x > top) top = x;
      if (total - top > mid) {
        trips++;
        total = x;
        top = x;
      }
    }
    if (trips <= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

const k = data[1];
console.log(String(minCartLimit(data.slice(2), k)));
