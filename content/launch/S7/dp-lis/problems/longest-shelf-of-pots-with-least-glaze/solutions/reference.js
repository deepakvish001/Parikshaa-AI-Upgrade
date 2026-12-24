const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// [number of pots, smallest total cost]
function bestDisplay(n, s, c) {
  const sizes = [...new Set(s)].sort((a, b) => a - b);
  const m = sizes.length;
  const len = new Array(m + 1).fill(0), cost = new Array(m + 1).fill(0);
  let bestLen = 0, bestCost = 0;
  for (let i = 0; i < n; i++) {
    let lo = 0, hi = m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sizes[mid] < s[i]) lo = mid + 1;
      else hi = mid;
    }
    let length = 0, paid = 0;
    for (let k = lo; k > 0; k &= k - 1)
      if (len[k] > length || (len[k] === length && cost[k] < paid)) {
        length = len[k];
        paid = cost[k];
      }
    length++;
    paid += c[i];
    if (length > bestLen || (length === bestLen && paid < bestCost)) {
      bestLen = length;
      bestCost = paid;
    }
    for (let k = lo + 1; k <= m; k += k & -k)
      if (length > len[k] || (length === len[k] && paid < cost[k])) {
        len[k] = length;
        cost[k] = paid;
      }
  }
  return [bestLen, bestCost];
}

const n = data[0];
console.log(bestDisplay(n, data.slice(1, n + 1), data.slice(n + 1)).join(" "));
