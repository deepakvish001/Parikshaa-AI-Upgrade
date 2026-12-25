const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest changes.
function fewestChanges(a, m) {
  const n = a.length;
  const d = new Int32Array(2 * m + 2);
  for (let i = 0; i < n / 2; i++) {
    const x = Math.min(a[i], a[n - 1 - i]);
    const y = Math.max(a[i], a[n - 1 - i]);
    d[2] += 2;
    d[x + 1] -= 1;
    d[x + y] -= 1;
    d[x + y + 1] += 1;
    d[y + m + 1] += 1;
  }
  let best = n;
  let cost = 0;
  for (let t = 2; t <= 2 * m; t++) {
    cost += d[t];
    if (cost < best) best = cost;
  }
  return best;
}

console.log(fewestChanges(data.slice(2), data[1]));
