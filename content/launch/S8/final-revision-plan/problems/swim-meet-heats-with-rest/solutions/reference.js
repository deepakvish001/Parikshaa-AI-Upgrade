const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest total with at most k heats and the rest after each.
function bestPoints(p, r, k) {
  const n = p.length;
  let fewer = new Float64Array(n + 1);
  for (let swims = 1; swims <= k; swims++) {
    const row = new Float64Array(n + 1);
    for (let i = n - 1; i >= 0; i--) {
      const swim = p[i] + fewer[Math.min(n, i + r[i] + 1)];
      row[i] = Math.max(row[i + 1], swim);
    }
    fewer = row;
  }
  return fewer[0];
}

const p = [], r = [];
for (let i = 0; i < data[0]; i++) {
  p.push(data[2 + 2 * i]);
  r.push(data[3 + 2 * i]);
}
console.log(bestPoints(p, r, data[1]));
