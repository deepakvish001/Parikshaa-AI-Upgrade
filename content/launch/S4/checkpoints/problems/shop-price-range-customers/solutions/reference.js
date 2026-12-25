const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstAtLeast(a, x) {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// asks holds [low, high]. Return one count for each.
function countInRange(price, asks) {
  const ordered = Int32Array.from(price).sort();
  return asks.map(([low, high]) => firstAtLeast(ordered, high + 1) - firstAtLeast(ordered, low));
}

const n = data[0], q = data[1];
const price = data.slice(2, 2 + n);
const asks = [];
for (let i = 0; i < q; i++) asks.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(countInRange(price, asks).join("\n"));
