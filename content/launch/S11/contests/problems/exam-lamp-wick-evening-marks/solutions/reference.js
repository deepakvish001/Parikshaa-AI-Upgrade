const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function push(h, key, weight) {
  let i = h.length;
  h.push(null);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (h[p][0] <= key) break;
    h[i] = h[p];
    i = p;
  }
  h[i] = [key, weight];
}

function pop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let c = 2 * i + 1;
    if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++;
    if (h[c][0] >= last[0]) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = last;
  return top;
}

// lo[i] and hi[i] limit x[i] - x[i-1] (index 0 is not used). Return [cost, marks].
function wickPlan(n, t, w, lo, hi) {
  const left = [];
  const right = [];
  const anchor = new Array(n);
  let sl = 0, sr = 0, cost = 0;
  for (let i = 0; i < n; i++) {
    if (i) { sl += lo[i]; sr += hi[i]; }
    push(left, -(t[i] - sl), w[i]);
    push(right, t[i] - sr, w[i]);
    while (true) {
      const a = -left[0][0] + sl, b = right[0][0] + sr;
      if (a <= b) break;
      const p = pop(left), q = pop(right);
      const m = Math.min(p[1], q[1]);
      cost += m * (a - b);
      if (p[1] > m) push(left, p[0], p[1] - m);
      if (q[1] > m) push(right, q[0], q[1] - m);
      push(left, -(b - sl), m);
      push(right, a - sr, m);
    }
    anchor[i] = -left[0][0] + sl;
  }
  const marks = new Array(n);
  marks[n - 1] = anchor[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    marks[i] = Math.min(Math.max(anchor[i], marks[i + 1] - hi[i + 1]), marks[i + 1] - lo[i + 1]);
  }
  return [cost, marks];
}

const n = data[0];
const t = [data[1]], w = [data[2]], lo = [0], hi = [0];
for (let i = 3; i + 3 < data.length; i += 4) {
  t.push(data[i]);
  w.push(data[i + 1]);
  lo.push(data[i + 2]);
  hi.push(data[i + 3]);
}
const [cost, marks] = wickPlan(n, t, w, lo, hi);
console.log(cost);
console.log(marks.join(" "));
