const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the charge after k laps.
function chargeAfterLaps(n, c, e, k, a) {
  const cut = (x) => Math.min(c, Math.max(0, x));
  let low = 0, high = c, first = e, total = 0;
  for (const v of a) {
    low = cut(low + v);
    high = cut(high + v);
    first = cut(first + v);
    total += v;
  }
  if (total !== 0 && k - 1 > Math.floor(c / Math.abs(total))) return total > 0 ? high : low;
  return Math.min(high, Math.max(low, first + (k - 1) * total));
}

const [n, c, e, k] = data;
console.log(String(chargeAfterLaps(n, c, e, k, data.slice(4))));
