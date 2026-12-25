const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest sacks that can make the blend (X, Y), or -1.
function fewestSacks(xs, ys, X, Y) {
  const all = [];
  for (let i = 0; i < xs.length; i++) {
    const a = xs[i] - X;
    const b = ys[i] - Y;
    if (a === 0 && b === 0) return 1;
    all.push([a, b]);
  }
  const side = (d) => (d[1] > 0 || (d[1] === 0 && d[0] > 0) ? 0 : 1);
  const cross = (u, v) => {
    const c = u[0] * v[1] - u[1] * v[0];
    if (Math.abs(c) > 1e6) return Math.sign(c);
    const exact = BigInt(u[0]) * BigInt(v[1]) - BigInt(u[1]) * BigInt(v[0]);
    return exact > 0n ? 1 : exact < 0n ? -1 : 0;
  };
  const turn = (u, v) => side(u) - side(v) || -cross(u, v);
  all.sort(turn);
  const dirs = [];
  for (const d of all) if (!dirs.length || turn(dirs[dirs.length - 1], d) !== 0) dirs.push(d);
  for (const d of dirs) {
    const back = [-d[0], -d[1]];
    let lo = 0;
    let hi = dirs.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (turn(dirs[mid], back) < 0) lo = mid + 1;
      else hi = mid;
    }
    if (lo < dirs.length && turn(dirs[lo], back) === 0) return 2;
  }
  for (let i = 0; i < dirs.length; i++) {
    if (cross(dirs[(i + dirs.length - 1) % dirs.length], dirs[i]) <= 0) return -1;
  }
  return 3;
}

const n = data[0];
const xs = [];
const ys = [];
for (let i = 0; i < n; i++) {
  xs.push(data[3 + 2 * i]);
  ys.push(data[4 + 2 * i]);
}
console.log(fewestSacks(xs, ys, data[1], data[2]));
