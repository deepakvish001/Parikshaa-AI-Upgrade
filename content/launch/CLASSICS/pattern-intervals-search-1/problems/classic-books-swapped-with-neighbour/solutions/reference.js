const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// shelf holds the codes as they stand now. Return the place from 1, or -1.
function findBook(shelf, code) {
  let low = 0;
  let high = shelf.length - 1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    for (const at of [mid, mid - 1, mid + 1]) {
      if (at >= low && at <= high && shelf[at] === code) return at + 1;
    }
    if (code < shelf[mid]) high = mid - 2;
    else low = mid + 2;
  }
  return -1;
}

const n = data[0];
const q = data[1];
const shelf = data.slice(2, 2 + n);
const out = [];
for (let i = 0; i < q; i++) out.push(findBook(shelf, data[2 + n + i]));
console.log(out.join("\n"));
