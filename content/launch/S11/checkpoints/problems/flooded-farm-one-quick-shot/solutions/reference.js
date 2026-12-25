const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest total of health points.
function mostSaved(T, t, v, d) {
  const order = t.map((_, i) => i).sort((a, b) => t[a] * d[b] - t[b] * d[a]);
  const plain = new Array(T + 1).fill(-1e18), shot = new Array(T + 1).fill(-1e18);
  plain[0] = 0;
  for (const i of order) {
    for (let x = T; x >= 0; x--) {
      if (plain[x] + v[i] > shot[x]) shot[x] = plain[x] + v[i];
      if (x >= t[i]) {
        const gain = v[i] - d[i] * x;
        if (shot[x - t[i]] + gain > shot[x]) shot[x] = shot[x - t[i]] + gain;
        if (plain[x - t[i]] + gain > plain[x]) plain[x] = plain[x - t[i]] + gain;
      }
    }
  }
  let best = 0;
  for (let x = 0; x <= T; x++) best = Math.max(best, plain[x], shot[x]);
  return best;
}

const n = data[0], T = data[1];
const t = [], v = [], d = [];
for (let i = 0; i < n; i++) {
  t.push(data[2 + 3 * i]);
  v.push(data[3 + 3 * i]);
  d.push(data[4 + 3 * i]);
}
console.log(String(mostSaved(T, t, v, d)));
