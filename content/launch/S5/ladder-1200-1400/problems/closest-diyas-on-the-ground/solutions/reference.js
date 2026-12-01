const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Squared distances are at most 8 * 10^12, far below 2^53, so Numbers are exact here.
function closest(pts) {
  // pts sorted by x; returns [best squared distance, pts sorted by y]
  const n = pts.length;
  if (n <= 3) {
    let best = Infinity;
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++) {
        const dx = pts[i][0] - pts[j][0], dy = pts[i][1] - pts[j][1];
        best = Math.min(best, dx * dx + dy * dy);
      }
    return [best, pts.slice().sort((p, q) => p[1] - q[1])];
  }
  const mid = n >> 1;
  const midx = pts[mid][0];
  const [bl, left] = closest(pts.slice(0, mid));
  const [br, right] = closest(pts.slice(mid));
  let best = Math.min(bl, br);
  const merged = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) merged.push(left[i][1] <= right[j][1] ? left[i++] : right[j++]);
  while (i < left.length) merged.push(left[i++]);
  while (j < right.length) merged.push(right[j++]);
  const strip = merged.filter((p) => (p[0] - midx) * (p[0] - midx) < best);
  for (let a = 0; a < strip.length; a++)
    for (let b = a + 1; b < strip.length; b++) {
      const dy = strip[b][1] - strip[a][1];
      if (dy * dy >= best) break;
      const dx = strip[b][0] - strip[a][0];
      best = Math.min(best, dx * dx + dy * dy);
    }
  return [best, merged];
}

function closestPair(pts) {
  pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  return closest(pts)[0];
}

const n = Number(data[0]);
const pts = [];
for (let i = 0; i < n; i++) pts.push([Number(data[1 + 2 * i]), Number(data[2 + 2 * i])]);
process.stdout.write(String(closestPair(pts)) + "\n");
