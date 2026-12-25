const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function angleKey(x, y) {
  if (y === 0) return [x > 0 ? 0 : 1, -Number.MAX_VALUE];
  return [y > 0 ? 0 : 1, -x / y + 0];
}
function bestSwing(a, b, xs, ys, ws) {
  const [limitHalf, limitRatio] = angleKey(a, b);
  const events = [];
  let total = 0;
  for (let i = 0; i < xs.length; i++) {
    const x = xs[i];
    const y = ys[i];
    const w = ws[i];
    const [half, ratio] = angleKey(x, y);
    const back = angleKey(x * a + y * b, y * a - x * b);
    events.push([back[0], back[1], 0, w]);
    events.push([half, ratio, 1, -w]);
    if (half < limitHalf || (half === limitHalf && ratio < limitRatio)) total += w;
  }
  events.sort((p, q) => p[0] - q[0] || (p[1] < q[1] ? -1 : p[1] > q[1] ? 1 : 0) || p[2] - q[2]);
  let best = Math.max(0, total);
  for (let i = 0; i < events.length; i++) {
    total += events[i][3];
    const next = events[i + 1];
    if (!next || next[0] !== events[i][0] || next[1] !== events[i][1] || next[2] !== events[i][2]) best = Math.max(best, total);
  }
  return best;
}

const [n, a, b] = data;
const xs = [];
const ys = [];
const ws = [];
for (let i = 0; i < n; i++) {
  xs.push(data[3 + 3 * i]);
  ys.push(data[4 + 3 * i]);
  ws.push(data[5 + 3 * i]);
}
console.log(String(bestSwing(a, b, xs, ys, ws)));
