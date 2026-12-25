const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a direction v with sum v[j] * cols[j] = 0 and largest |v[j]| = 1; there are d + 1 columns
function kernel(cols, d) {
  const m = cols.length;
  const rows = Array.from({ length: d }, (_, i) => cols.map((col) => col[i]));
  const place = cols.map((_, j) => j);
  let step = 0;
  for (; step < d; step++) {
    let top = 0, r = -1, c = -1;
    for (let i = step; i < d; i++) {
      for (let j = step; j < m; j++) {
        const a = Math.abs(rows[i][place[j]]);
        if (a > top) [top, r, c] = [a, i, j];
      }
    }
    if (top < 1e-7) break;
    [rows[step], rows[r]] = [rows[r], rows[step]];
    [place[step], place[c]] = [place[c], place[step]];
    for (let i = step + 1; i < d; i++) {
      const f = rows[i][place[step]] / rows[step][place[step]];
      for (let j = step; j < m; j++) rows[i][place[j]] -= f * rows[step][place[j]];
    }
  }
  const v = new Array(m).fill(0);
  v[place[step]] = 1;
  for (let i = step - 1; i >= 0; i--) {
    let sum = 0;
    for (let j = i + 1; j <= step; j++) sum += rows[i][place[j]] * v[place[j]];
    v[place[i]] = -sum / rows[i][place[i]];
  }
  const most = Math.max(...v.map(Math.abs));
  return v.map((a) => a / most);
}

// boxes[i][j]: beads of kind j + 1 in box i + 1. Return the numbers of the chosen boxes, from 1.
function pickBoxes(boxes, d) {
  const full = [], none = [];
  let held = [], x = [];
  for (let i = 0; i < boxes.length; i++) {
    held.push(i);
    x.push(0.5);
    if (held.length <= d) continue;
    const v = kernel(held.map((j) => boxes[j]), d);
    let step = Infinity;
    v.forEach((b, j) => {
      if (b > 0) step = Math.min(step, (1 - x[j]) / b);
      if (b < 0) step = Math.min(step, x[j] / -b);
    });
    const keep = [], left = [];
    held.forEach((box, j) => {
      const part = x[j] + step * v[j];
      if (part < 1e-12) none.push(box);
      else if (part > 1 - 1e-12) full.push(box);
      else {
        keep.push(box);
        left.push(part);
      }
    });
    held = keep;
    x = left;
  }
  const small = full.length <= none.length ? full : none;
  return [...small, ...held].map((i) => i + 1).sort((a, b) => a - b);
}

const [n, d] = data;
const boxes = [];
for (let i = 0; i < n; i++) boxes.push(data.slice(2 + i * d, 2 + (i + 1) * d));
const chosen = pickBoxes(boxes, d);
console.log(chosen.length + "\n" + chosen.join(" "));
