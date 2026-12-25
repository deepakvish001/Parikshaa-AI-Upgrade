const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pair j is animals a[j] and b[j] (0-based). Return [ways, smallest difference].
function splitWays(w, a, b) {
  const n = w.length;
  const reach = w.slice();
  for (let j = 0; j < a.length; j++) {
    reach[a[j]] = Math.max(reach[a[j]], w[b[j]]);
    reach[b[j]] = Math.max(reach[b[j]], w[a[j]]);
  }
  const order = w.map((_, i) => i).sort((x, y) => w[x] - w[y]);
  let ways = 0, best = -1, top = 0;
  for (let k = 0; k + 1 < n; k++) {
    top = Math.max(top, reach[order[k]]);
    if (w[order[k + 1]] > top) {
      ways++;
      const diff = Math.abs(2 * (k + 1) - n);
      if (best < 0 || diff < best) best = diff;
    }
  }
  return [ways, best];
}

const n = data[0], m = data[1];
const w = data.slice(2, 2 + n);
const a = [], b = [];
for (let j = 0; j < m; j++) {
  a.push(data[2 + n + 2 * j] - 1);
  b.push(data[3 + n + 2 * j] - 1);
}
console.log(splitWays(w, a, b).join(" "));
