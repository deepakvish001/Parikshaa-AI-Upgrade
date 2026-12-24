const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rating is in final table order. Return the number of big upsets.
function countUpsets(rating, D) {
  const values = Int32Array.from(rating).sort();
  const len = values.length;
  const lowerBound = (x) => {
    let lo = 0, hi = len;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (values[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const tree = new Int32Array(len + 1);
  let total = 0;
  for (const value of rating) {
    for (let i = lowerBound(value - D); i > 0; i &= i - 1) total += tree[i];
    for (let i = lowerBound(value) + 1; i <= len; i += i & -i) tree[i]++;
  }
  return total;
}

console.log(countUpsets(data.slice(2), data[1]));
