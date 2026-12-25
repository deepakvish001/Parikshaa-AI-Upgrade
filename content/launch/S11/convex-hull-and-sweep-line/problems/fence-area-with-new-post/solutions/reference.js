const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function grownAreas(xs, ys, px, py) {
  const n = xs.length;
  const vx = xs.map((x) => x - xs[0]);
  const vy = ys.map((y) => y - ys[0]);
  const pref = new Array(n + 1).fill(0);
  for (let j = 0; j < n; j++) {
    const k = (j + 1) % n;
    pref[j + 1] = pref[j] + vx[j] * vy[k] - vy[j] * vx[k];
  }
  const total = pref[n];
  const wedge = (x, y) => {
    let lo = 1;
    let hi = n - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (vx[mid] * y - vy[mid] * x >= 0) lo = mid;
      else hi = mid;
    }
    return lo;
  };
  return px.map((qx, w) => {
    const x = qx - xs[0];
    const y = py[w] - ys[0];
    const seen = (i) => {
      const j = ((i % n) + n) % n;
      const k = (j + 1) % n;
      return (vx[k] - vx[j]) * (y - vy[j]) - (vy[k] - vy[j]) * (x - vx[j]) < 0;
    };
    const first = vx[1] * y - vy[1] * x < 0;
    const last = vx[n - 1] * y - vy[n - 1] * x > 0;
    let a = 0;
    let b = 0;
    if (first && last) b = wedge(-x, -y);
    else if (first) b = n - 1;
    else if (last) a = n - 1;
    else {
      a = wedge(x, y);
      if (!seen(a)) return total;
    }
    let lo = 1;
    let hi = (b - a + n) % n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (seen(a + mid)) lo = mid + 1;
      else hi = mid;
    }
    const end = (a + lo) % n;
    lo = 1;
    hi = (a - b + n) % n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (seen(a - mid)) lo = mid + 1;
      else hi = mid;
    }
    const start = (a - lo + 1 + n) % n;
    const chain = pref[end] - pref[start] + (end < start ? total : 0);
    const cross = x * (vy[start] - vy[end]) - y * (vx[start] - vx[end]);
    return total - chain - cross;
  });
}

const n = data[0];
const xs = [];
const ys = [];
const px = [];
const py = [];
for (let i = 0; i < n; i++) {
  xs.push(data[2 + 2 * i]);
  ys.push(data[3 + 2 * i]);
}
for (let i = 2 + 2 * n; i < data.length; i += 2) {
  px.push(data[i]);
  py.push(data[i + 1]);
}
console.log(grownAreas(xs, ys, px, py).join("\n"));
