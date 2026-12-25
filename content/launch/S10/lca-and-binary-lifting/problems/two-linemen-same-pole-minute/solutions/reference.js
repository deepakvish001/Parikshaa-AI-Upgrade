const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// trips holds [a, b, c, d, s]. Return one minute (or -1) per pair.
function meetMinutes(n, parent, trips) {
  const depth = new Int32Array(n + 1);
  const up = [new Int32Array(n + 1).fill(1)];
  for (let i = 2; i <= n; i++) {
    depth[i] = depth[parent[i]] + 1;
    up[0][i] = parent[i];
  }
  for (let j = 1; j < 16; j++) {
    const jump = up[j - 1];
    up.push(jump.map((p) => jump[p]));
  }
  const meet = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    const gap = depth[a] - depth[b];
    for (let j = 0; j < 16; j++) if ((gap >> j) & 1) a = up[j][a];
    if (a === b) return a;
    for (let j = 15; j >= 0; j--)
      if (up[j][a] !== up[j][b]) {
        a = up[j][a];
        b = up[j][b];
      }
    return up[0][a];
  };
  const dist = (a, b) => depth[a] + depth[b] - 2 * depth[meet(a, b)];
  const middle = (a, b, c) => [meet(a, b), meet(a, c), meet(b, c)].reduce((p, r) => (depth[r] > depth[p] ? r : p));
  return trips.map(([a, b, c, d, s]) => {
    let x = middle(a, b, c);
    let y = middle(a, b, d);
    if (x === y && dist(c, x) + dist(x, d) !== dist(c, d)) return -1;
    let first = dist(a, x);
    let last = dist(a, y);
    if (first > last) {
      [x, y] = [y, x];
      [first, last] = [last, first];
    }
    const span = last - first;
    const cx = dist(c, x);
    const cy = dist(c, y);
    if (cx < cy) return first === s + cx ? first : -1;
    const twice = s + cy + span - first;
    if (twice % 2 !== 0 || twice < 0 || twice > 2 * span) return -1;
    return first + twice / 2;
  });
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const trips = [];
for (let i = 0; i < q; i++) trips.push(data.slice(n + 1 + 5 * i, n + 6 + 5 * i));
console.log(meetMinutes(n, parent, trips).join("\n"));
