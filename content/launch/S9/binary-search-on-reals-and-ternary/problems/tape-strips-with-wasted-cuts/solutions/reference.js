const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest length L, or 0.
function longestStrip(rolls, k, w) {
  let low = 0, high = 0;
  for (const a of rolls) high = Math.max(high, a);
  for (let it = 0; it < 100; it++) {
    const mid = (low + high) / 2;
    let strips = 0;
    for (let i = 0; i < rolls.length && strips < k; i++) strips += Math.floor((rolls[i] + w) / (mid + w));
    if (strips >= k) low = mid;
    else high = mid;
  }
  return low;
}

const [n, k, w] = data;
console.log(longestStrip(data.slice(3, 3 + n), k, w).toFixed(9));
