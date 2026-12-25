const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// piece i takes t[i] hours (twice that for trainees) and fines w[i] per hour. Return the smallest total.
function leastFine(n, t, w) {
  const order = [...Array(n).keys()].sort((x, y) => t[x] * w[y] - t[y] * w[x]);
  let best = [0];
  let total = 0;
  for (const i of order) {
    const d = t[i], c = w[i];
    const nxt = new Array(total + d + 1).fill(Infinity);
    for (let a = 0; a <= total; a++) {
      const v = best[a];
      if (v === Infinity) continue;
      nxt[a + d] = Math.min(nxt[a + d], v + c * (a + d));
      nxt[a] = Math.min(nxt[a], v + 2 * c * (total - a + d));
    }
    best = nxt;
    total += d;
  }
  return Math.min(...best);
}

const n = data[0];
const t = [], w = [];
for (let i = 0; i < n; i++) {
  t.push(data[1 + 2 * i]);
  w.push(data[2 + 2 * i]);
}
console.log(leastFine(n, t, w));
