const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
function addPoint(hull, p, side, x, y) {
  while (hull.length > 1) {
    const a = hull[hull.length - 2];
    const b = hull[hull.length - 1];
    if (side * ((x[b] - x[a]) * (y[p] - y[a]) - (y[b] - y[a]) * (x[p] - x[a])) < 0) break;
    hull.pop();
  }
  hull.push(p);
}
// Return a string with one '1' (lit) or '0' (dark) for every '?' event.
function lampAnswers(kind, x, y) {
  const n = kind.length;
  const out = [];
  const end = new Array(n).fill(n);
  for (let i = 0; i < n; i++) if (kind[i] === "-") end[x[i] - 1] = i;
  let size = 1;
  while (size < n) size *= 2;
  const lamps = [];
  for (let i = 0; i < n; i++) if (kind[i] === "+") lamps.push(i);
  lamps.sort((a, b) => x[a] - x[b] || y[a] - y[b]);
  const upper = Array.from({ length: 2 * size }, () => []);
  const lower = Array.from({ length: 2 * size }, () => []);
  for (const i of lamps) {
    let left = i + size;
    let right = end[i] + size;
    while (left < right) {
      if (left & 1) {
        addPoint(upper[left], i, 1, x, y);
        addPoint(lower[left], i, -1, x, y);
        left++;
      }
      if (right & 1) {
        --right;
        addPoint(upper[right], i, 1, x, y);
        addPoint(lower[right], i, -1, x, y);
      }
      left >>= 1;
      right >>= 1;
    }
  }
  for (let i = 0; i < n; i++) {
    if (kind[i] !== "?") continue;
    const px = x[i];
    const py = y[i];
    const need = px * px + py * py;
    let lit = false;
    for (let node = i + size; node && !lit; node >>= 1) {
      const hull = py >= 0 ? upper[node] : lower[node];
      if (hull.length === 0) continue;
      let best;
      if (py === 0) {
        best = Math.max(px * x[hull[0]], px * x[hull[hull.length - 1]]);
      } else {
        let lo = 0;
        let hi = hull.length - 1;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          const a = hull[mid];
          const b = hull[mid + 1];
          if (px * (x[b] - x[a]) + py * (y[b] - y[a]) > 0) lo = mid + 1;
          else hi = mid;
        }
        best = px * x[hull[lo]] + py * y[hull[lo]];
      }
      lit = 2 * best >= need;
    }
    out.push(lit ? "1" : "0");
  }
  return out.join("");
}

const n = Number(data[0]);
const kind = [];
const x = [];
const y = [];
let at = 1;
for (let i = 0; i < n; i++) {
  kind.push(data[at]);
  x.push(Number(data[at + 1]));
  if (data[at] === "-") {
    y.push(0);
    at += 2;
  } else {
    y.push(Number(data[at + 2]));
    at += 3;
  }
}
console.log([...lampAnswers(kind, x, y)].map((c) => (c === "1" ? "YES" : "NO")).join("\n"));
