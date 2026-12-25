const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest carton strength that packs everything, or -1.
function smallestStrength(k, c, weight) {
  if (weight.length > k * c) return -1;
  let low = 0, high = 0;
  for (const x of weight) {
    low = Math.max(low, x);
    high += x;
  }
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let used = 1, load = 0, items = 0;
    for (const x of weight) {
      if (load + x > mid || items === c) { used++; load = 0; items = 0; }
      load += x;
      items++;
    }
    if (used <= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

console.log(smallestStrength(data[1], data[2], data.slice(3)));
