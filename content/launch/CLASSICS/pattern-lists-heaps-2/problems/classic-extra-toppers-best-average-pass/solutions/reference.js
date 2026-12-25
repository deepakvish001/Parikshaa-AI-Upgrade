const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] of the t[i] students of class i pass. Return the best average rate.
function bestAverage(p, t, m) {
  const n = p.length;
  const gain = (i) => (t[i] - p[i]) / (t[i] * (t[i] + 1));
  const key = p.map((_, i) => gain(i));
  const heap = p.map((_, i) => i);
  const down = (at) => {
    while (2 * at + 1 < n) {
      let c = 2 * at + 1;
      if (c + 1 < n && key[heap[c + 1]] > key[heap[c]]) c++;
      if (key[heap[c]] <= key[heap[at]]) return;
      [heap[at], heap[c]] = [heap[c], heap[at]];
      at = c;
    }
  };
  for (let i = (n >> 1) - 1; i >= 0; i--) down(i);
  for (let k = 0; k < m; k++) {
    const i = heap[0];
    p[i]++;
    t[i]++;
    key[i] = gain(i);
    down(0);
  }
  let sum = 0;
  for (let i = 0; i < n; i++) sum += p[i] / t[i];
  return sum / n;
}

const n = data[0], m = data[1];
const p = [], t = [];
for (let i = 0; i < n; i++) {
  p.push(data[2 + 2 * i]);
  t.push(data[3 + 2 * i]);
}
console.log(bestAverage(p, t, m).toFixed(6));
