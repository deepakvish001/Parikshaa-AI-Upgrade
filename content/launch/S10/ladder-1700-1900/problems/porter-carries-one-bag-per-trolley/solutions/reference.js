const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestLimit(n, m, w) {
  let low = 0;
  let high = 0;
  for (const x of w) high += x;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let used = 1;
    let total = 0;
    let top = 0;
    for (const x of w) {
      total += x;
      if (x > top) top = x;
      if (total - top > mid) {
        used++;
        total = top = x;
      }
    }
    if (used <= m) high = mid;
    else low = mid + 1;
  }
  return low;
}

const n = data[0];
const m = data[1];
console.log(String(smallestLimit(n, m, data.slice(2))));
