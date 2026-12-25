const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return 1 if some i < j < k has count[i] < count[j] < count[k], else 0.
function risingTriple(count) {
  let low = Infinity;
  let mid = Infinity;
  for (const x of count) {
    if (x > mid) return 1;
    if (x <= low) low = x;
    else mid = x;
  }
  return 0;
}

console.log(risingTriple(data.slice(1)) ? "YES" : "NO");
