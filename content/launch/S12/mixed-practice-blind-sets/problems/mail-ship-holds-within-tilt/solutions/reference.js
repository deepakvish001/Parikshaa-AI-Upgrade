const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of ways to choose holds; big is B and last is T.
function safeLoadings(n, w, big, last) {
  const half = n >> 1;
  let list = [0];
  for (let i = 0; i < half; i++) {
    const grown = [];
    for (const d of list) {
      if (d + w[i] <= big) grown.push(d + w[i]);
      if (d - w[i] >= -big) grown.push(d - w[i]);
    }
    list = grown;
  }
  const first = Float64Array.from(list).sort();
  const below = (x, orEqual) => {
    let lo = 0;
    let hi = first.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (first[mid] < x || (orEqual && first[mid] === x)) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let total = 0;
  const walk = (i, s, low, high) => {
    if (high - low > 2 * big) return;
    if (i === n) {
      const lo = Math.max(-big - low, -last - s);
      const hi = Math.min(big - high, last - s);
      if (lo <= hi) total += below(hi, true) - below(lo, false);
      return;
    }
    walk(i + 1, s + w[i], low, Math.max(high, s + w[i]));
    walk(i + 1, s - w[i], Math.min(low, s - w[i]), high);
  };
  walk(half, 0, 0, 0);
  return total;
}

console.log(String(safeLoadings(data[0], data.slice(3), data[1], data[2])));
