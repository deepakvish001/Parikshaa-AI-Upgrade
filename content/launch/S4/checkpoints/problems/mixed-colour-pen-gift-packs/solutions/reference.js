const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest number of packs.
function mostPacks(k, stock) {
  let total = 0;
  for (const s of stock) total += s;
  let low = 0, high = Math.floor(total / k);
  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2);
    let usable = 0;
    for (const s of stock) usable += Math.min(s, mid);
    if (usable >= mid * k) low = mid;
    else high = mid - 1;
  }
  return low;
}

console.log(String(mostPacks(data[1], data.slice(2))));
