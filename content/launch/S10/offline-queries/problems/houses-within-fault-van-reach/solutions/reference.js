const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// house i is at (xs[i], ys[i]); question j is the van (vx[j], vy[j]) with range ds[j].
function reachable(xs, ys, vx, vy, ds) {
  const n = xs.length;
  const houses = xs.map((x, i) => [x + ys[i], x - ys[i]]).sort((a, b) => a[0] - b[0]);
  const values = xs.map((x, i) => x - ys[i]).sort((a, b) => a - b);
  const below = (x) => {
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (values[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const events = [];
  for (let j = 0; j < ds.length; j++) {
    const u = vx[j] + vy[j];
    const v = vx[j] - vy[j];
    const low = below(v - ds[j]);
    const high = below(v + ds[j] + 1);
    events.push([u + ds[j], j, 1, low, high]);
    events.push([u - ds[j] - 1, j, -1, low, high]);
  }
  events.sort((a, b) => a[0] - b[0]);
  const tree = new Int32Array(n + 1);
  const answer = new Array(ds.length).fill(0);
  let used = 0;
  for (const [edge, j, sign, low, high] of events) {
    while (used < n && houses[used][0] <= edge) {
      for (let i = below(houses[used][1]) + 1; i <= n; i += i & -i) tree[i]++;
      used++;
    }
    let inside = 0;
    for (let i = high; i > 0; i -= i & -i) inside += tree[i];
    for (let i = low; i > 0; i -= i & -i) inside -= tree[i];
    answer[j] += sign * inside;
  }
  return answer;
}

const [n, q] = data;
const xs = [];
const ys = [];
const vx = [];
const vy = [];
const ds = [];
for (let i = 0; i < n; i++) {
  xs.push(data[2 + 2 * i]);
  ys.push(data[3 + 2 * i]);
}
for (let i = 0; i < q; i++) {
  vx.push(data[2 + 2 * n + 3 * i]);
  vy.push(data[3 + 2 * n + 3 * i]);
  ds.push(data[4 + 2 * n + 3 * i]);
}
console.log(reachable(xs, ys, vx, vy, ds).join("\n"));
