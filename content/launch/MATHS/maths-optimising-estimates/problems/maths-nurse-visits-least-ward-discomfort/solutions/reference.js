const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the total as a BigInt.
function leastDiscomfort(B, a, d) {
  const n = a.length;
  let low = 1;
  let high = 1;
  for (let i = 0; i < n; i++) high = Math.max(high, a[i] * (2 * d[i] - 1) + 1);
  while (low < high) {
    const g = Math.floor((low + high) / 2);
    let used = 0;
    for (let i = 0; i < n; i++) {
      const keep = Math.floor(Math.floor((g + a[i] - 1) / a[i]) / 2);
      if (keep < d[i]) used += d[i] - keep;
    }
    if (used <= B) high = g;
    else low = g + 1;
  }
  let used = 0;
  let total = 0n;
  for (let i = 0; i < n; i++) {
    const keep = Math.min(d[i], Math.floor(Math.floor((low + a[i] - 1) / a[i]) / 2));
    used += d[i] - keep;
    total += BigInt(a[i]) * BigInt(keep) * BigInt(keep);
  }
  return total - BigInt(B - used) * BigInt(low - 1);
}

const n = data[0];
console.log(leastDiscomfort(data[1], data.slice(2, 2 + n), data.slice(2 + n)).toString());
