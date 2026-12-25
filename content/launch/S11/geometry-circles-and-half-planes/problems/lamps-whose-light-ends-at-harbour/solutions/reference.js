const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lamps: points [x, y]; nights: pairs [l, r], 1-indexed. Return one distance for each night.
function farthestSpots(lamps, nights) {
  const n = lamps.length;
  const PX = new Float64Array(40 * n + 4);
  const PY = new Float64Array(40 * n + 4);
  const off = [new Int32Array(2 * n), new Int32Array(2 * n)];
  const len = [new Int32Array(2 * n), new Int32Array(2 * n)];
  let used = 0;
  for (let i = 2 * n - 1; i >= 1; i--) {
    for (let s = 0; s < 2; s++) {
      const start = used;
      off[s][i] = start;
      if (i >= n) {
        PX[used] = lamps[i - n][0];
        PY[used++] = lamps[i - n][1];
        len[s][i] = 1;
        continue;
      }
      let a = off[s][2 * i];
      let b = off[s][2 * i + 1];
      const ae = a + len[s][2 * i];
      const be = b + len[s][2 * i + 1];
      const sign = s === 0 ? -1 : 1;
      while (a < ae || b < be) {
        const left = b >= be || (a < ae && (PX[a] < PX[b] || (PX[a] === PX[b] && PY[a] <= PY[b])));
        const from = left ? a++ : b++;
        const x = PX[from];
        const y = PY[from];
        if (used > start && PX[used - 1] === x && PY[used - 1] === y) continue;
        while (used - start > 1) {
          const ox = PX[used - 2];
          const oy = PY[used - 2];
          if (sign * ((PX[used - 1] - ox) * (y - oy) - (PY[used - 1] - oy) * (x - ox)) > 0) break;
          used--;
        }
        PX[used] = x;
        PY[used++] = y;
      }
      len[s][i] = used - start;
    }
  }
  const nodes = new Int32Array(64);
  let count = 0;
  let fx = 0;
  let fy = 0;
  const support = (vx, vy) => {
    const ux = -vx;
    const uy = -vy;
    const s = uy >= 0 ? 0 : 1;
    let best = Infinity;
    for (let k = 0; k < count; k++) {
      const base = off[s][nodes[k]];
      let lo = 0;
      let hi = len[s][nodes[k]] - 1;
      if (uy === 0) {
        lo = ux > 0 ? hi : 0;
      } else {
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (ux * (PX[base + mid + 1] - PX[base + mid]) + uy * (PY[base + mid + 1] - PY[base + mid]) > 0) lo = mid + 1;
          else hi = mid;
        }
      }
      const value = vx * PX[base + lo] + vy * PY[base + lo];
      if (value < best) {
        best = value;
        fx = PX[base + lo];
        fy = PY[base + lo];
      }
    }
  };
  const gap = (ax, ay, bx, by) => {
    const dx = bx - ax;
    const dy = by - ay;
    const length = dx * dx + dy * dy;
    const t = -(ax * dx + ay * dy);
    if (t <= 0) return ax * ax + ay * ay;
    if (t >= length) return bx * bx + by * by;
    const c = ax * by - ay * bx;
    return (c * c) / length;
  };
  const closest = (ax, ay) => {
    let bx = 0;
    let by = 0;
    let two = false;
    for (;;) {
      if (!two) {
        if (ax === 0 && ay === 0) return 0;
        support(ax, ay);
        if (fx * ax + fy * ay >= ax * ax + ay * ay) return Math.hypot(ax, ay);
        bx = fx;
        by = fy;
        two = true;
        continue;
      }
      const dx = bx - ax;
      const dy = by - ay;
      const length = dx * dx + dy * dy;
      const t = -(ax * dx + ay * dy);
      if (t <= 0) {
        two = false;
        continue;
      }
      if (t >= length) {
        ax = bx;
        ay = by;
        two = false;
        continue;
      }
      const turn = ax * by - ay * bx;
      if (turn === 0) return 0;
      const nx = turn > 0 ? dy : -dy;
      const ny = turn > 0 ? -dx : dx;
      const height = Math.abs(turn);
      support(nx, ny);
      const wx = fx;
      const wy = fy;
      if (nx * wx + ny * wy >= height) return height / Math.sqrt(length);
      const bw = bx * wy - by * wx;
      const wa = wx * ay - wy * ax;
      if ((turn > 0 && bw >= 0 && wa >= 0) || (turn < 0 && bw <= 0 && wa <= 0)) return 0;
      if (gap(ax, ay, wx, wy) > gap(bx, by, wx, wy)) {
        ax = bx;
        ay = by;
      }
      bx = wx;
      by = wy;
    }
  };
  return nights.map(([l, r]) => {
    count = 0;
    for (let lo = l - 1 + n, hi = r + n; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) nodes[count++] = lo++;
      if (hi & 1) nodes[count++] = --hi;
    }
    return 2 * closest(lamps[l - 1][0], lamps[l - 1][1]);
  });
}

const n = data[0];
const q = data[1];
const pairs = [];
for (let i = 0; i < n + q; i++) pairs.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(farthestSpots(pairs.slice(0, n), pairs.slice(n)).join("\n"));
