const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// corners[i] = [x, y], counter-clockwise; (px, py) is the lamp post. Return the area.
function smallestBed(corners, px, py) {
  const n = corners.length;
  const vx = corners.map((c) => c[0] - px);
  const vy = corners.map((c) => c[1] - py);
  const cr = vx.map((x, i) => x * vy[(i + 1) % n] - vy[i] * vx[(i + 1) % n]);
  const pre = new Float64Array(2 * n + 1);
  for (let i = 0; i < 2 * n; i++) pre[i + 1] = pre[i] + cr[i % n];
  const total = pre[n];
  let best = total;
  let j = 0;
  while (true) {
    const k = (j + 1) % n;
    if (vx[j] * -vy[0] - vy[j] * -vx[0] >= 0 && vx[k] * -vy[0] - vy[k] * -vx[0] < 0) break;
    j++;
  }
  let i = 0;
  let dx = vx[0];
  let dy = vy[0];
  while (i < n) {
    const a = i, b = j % n, a1 = (a + 1) % n, b1 = (b + 1) % n;
    const ex = vx[a1] - vx[a], ey = vy[a1] - vy[a];
    const fx = vx[b1] - vx[b], fy = vy[b1] - vy[b];
    const turn = vx[a1] * -vy[b1] - vy[a1] * -vx[b1];
    const nx = turn >= 0 ? vx[a1] : -vx[b1];
    const ny = turn >= 0 ? vy[a1] : -vy[b1];
    const walls = [[dx, dy]];
    const det = ex * fy - ey * fx;
    if (det !== 0) {
      const mx = (-cr[a] * fx - cr[b] * ex) / det;
      const my = (-cr[a] * fy - cr[b] * ey) / det;
      if (dx * my - dy * mx > 0 && mx * ny - my * nx > 0) walls.push([mx, my]);
    }
    for (const [wx, wy] of walls) {
      const t = cr[a] / (wx * ey - wy * ex);
      const s = cr[b] / (wy * fx - wx * fy);
      const first = t * (wx * vy[a1] - wy * vx[a1]);
      const last = -s * (vx[b] * wy - vy[b] * wx);
      const area = first + (pre[j] - pre[i + 1]) + last;
      best = Math.min(best, area, total - area);
    }
    dx = nx;
    dy = ny;
    if (turn >= 0) i++;
    if (turn <= 0) j++;
  }
  return best / 2;
}

const [n, px, py] = data;
const corners = [];
for (let i = 0; i < n; i++) corners.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(smallestBed(corners, px, py).toFixed(9));
