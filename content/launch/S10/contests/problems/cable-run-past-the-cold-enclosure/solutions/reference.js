const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const halfOf = (x, y) => (y > 0 || (y === 0 && x > 0) ? 0 : 1);

function before(ax, ay, bx, by) {
  const ha = halfOf(ax, ay);
  const hb = halfOf(bx, by);
  return ha !== hb ? ha < hb : ax * by - ay * bx > 0;
}

// corners: [x, y] pairs counter-clockwise. runs: [x1, y1, x2, y2]. Return 1 or 0 for every run.
function cableHits(corners, runs) {
  const n = corners.length;
  const edges = corners.map((c, i) => [corners[(i + 1) % n][0] - c[0], corners[(i + 1) % n][1] - c[1]]);
  let base = 0;
  for (let i = 1; i < n; i++) if (before(edges[i][0], edges[i][1], edges[base][0], edges[base][1])) base = i;
  const order = edges.map((_, i) => edges[(base + i) % n]);
  const extreme = (nx, ny) => {
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (before(order[mid][0], order[mid][1], -ny, nx)) lo = mid + 1;
      else hi = mid;
    }
    return (base + lo) % n;
  };
  return runs.map(([px, py, qx, qy]) => {
    const dx = qx - px;
    const dy = qy - py;
    const top = extreme(-dy, dx);
    const bottom = extreme(dy, -dx);
    const side = (i) => {
      const c = corners[((i % n) + n) % n];
      return dx * (c[1] - py) - dy * (c[0] - px);
    };
    if (side(top) < 0 || side(bottom) > 0) return 0;
    let hit = 1;
    for (const [start, stop, sign] of [[bottom, top, 1], [top, bottom, -1]]) {
      let lo = 0;
      let hi = (stop - start + n) % n;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (sign * side(start + mid) < 0) lo = mid + 1;
        else hi = mid;
      }
      const k = start + lo;
      for (let j = k - 2; j < k + 2; j++) {
        const a = corners[(j + n) % n];
        const b = corners[(j + 1 + n) % n];
        const wx = b[0] - a[0];
        const wy = b[1] - a[1];
        if (wx * (py - a[1]) - wy * (px - a[0]) < 0 && wx * (qy - a[1]) - wy * (qx - a[0]) < 0) hit = 0;
      }
    }
    return hit;
  });
}

const n = data[0];
const q = data[1];
const corners = [];
for (let i = 0; i < n; i++) corners.push([data[2 + 2 * i], data[3 + 2 * i]]);
const runs = [];
for (let i = 0; i < q; i++) runs.push(data.slice(2 + 2 * n + 4 * i, 6 + 2 * n + 4 * i));
console.log(cableHits(corners, runs).map((h) => (h ? "YES" : "NO")).join("\n"));
