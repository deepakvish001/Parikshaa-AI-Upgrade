const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const a = data.slice(2, 2 + n);

// Blocks with at most lim different ids, counted by the entry where the block ends.
// The total stays below 2^53, so a plain Number holds it exactly.
function atMost(lim) {
  const cnt = new Map();   // id -> count in a[left..right]; an id at 0 is deleted
  let total = 0, left = 0;
  for (let right = 0; right < n; right++) {
    cnt.set(a[right], (cnt.get(a[right]) || 0) + 1);
    while (cnt.size > lim) {
      const c = cnt.get(a[left]) - 1;
      if (c === 0) cnt.delete(a[left]); else cnt.set(a[left], c);
      left++;
    }
    total += right - left + 1;
  }
  return total;
}

process.stdout.write(String(atMost(k) - atMost(k - 1)) + "\n");
