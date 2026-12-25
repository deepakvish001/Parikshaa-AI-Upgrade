const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of pairs with sum at most cap and difference at least gap.
function loadPairs(w, cap, gap) {
  const a = Float64Array.from(w).sort();
  const n = a.length;
  let lo = 0;
  let hi = n;
  let pairs = 0;
  for (let i = 0; i < n; i++) {
    while (lo < n && a[lo] < a[i] + gap) lo++;
    while (hi > 0 && a[hi - 1] > cap - a[i]) hi--;
    const start = Math.max(lo, i + 1);
    pairs += Math.max(0, hi - start);
  }
  return pairs;
}

console.log(String(loadPairs(data.slice(3), data[1], data[2])));
