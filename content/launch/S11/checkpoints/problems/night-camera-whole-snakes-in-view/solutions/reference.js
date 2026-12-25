const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const halfOf = (a) => (a[1] < 0 || (a[1] === 0 && a[0] < 0) ? 1 : 0);

function order(a, b) {
  if (a[2] !== b[2]) return a[2] - b[2];
  const ha = halfOf(a), hb = halfOf(b);
  if (ha !== hb) return ha - hb;
  return a[1] * b[0] - a[0] * b[1];
}
// (c, d) gives the width of the view; snakes[i] = [x1, y1, x2, y2]. Return the largest count.
function bestView(c, d, snakes) {
  const n = snakes.length;
  const begins = new Array(2 * n), ends = new Array(2 * n), far = new Array(n);
  snakes.forEach((p, i) => {
    let [x1, y1, x2, y2] = p;
    if (x1 * y2 - y1 * x2 < 0) [x1, y1, x2, y2] = [x2, y2, x1, y1];
    const s = [x1, y1, 0], e = [x2, y2, 0], f = [x1 * c - y1 * d, x1 * d + y1 * c, 0];
    if (order(e, s) < 0) e[2] = 1;
    if (order(f, s) < 0) f[2] = 1;
    begins[i] = s;
    ends[i] = e;
    far[i] = f;
    begins[n + i] = [s[0], s[1], s[2] + 1];
    ends[n + i] = [e[0], e[1], e[2] + 1];
  });
  const all = [...begins.keys()];
  const byStart = all.slice().sort((a, b) => order(begins[a], begins[b]));
  const byEnd = all.slice().sort((a, b) => order(ends[a], ends[b]));
  const mine = all.slice(0, n).sort((a, b) => order(begins[a], begins[b]));
  const state = new Int8Array(2 * n);
  let best = 0, seen = 0, gone = 0, come = 0;
  for (const i of mine) {
    while (gone < 2 * n && order(begins[byStart[gone]], begins[i]) < 0) {
      const j = byStart[gone++];
      if (state[j] === 1) seen--;
      state[j] = 2;
    }
    while (come < 2 * n && order(ends[byEnd[come]], far[i]) <= 0) {
      const j = byEnd[come++];
      if (state[j] === 0) {
        state[j] = 1;
        seen++;
      }
    }
    best = Math.max(best, seen);
  }
  return best;
}

const n = data[0];
const snakes = [];
for (let i = 0; i < n; i++) snakes.push(data.slice(3 + 4 * i, 7 + 4 * i));
console.log(bestView(data[1], data[2], snakes));
