const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const byTwo = (u, v) => u[0] - v[0] || u[1] - v[1];

function touches(walls, line, v) {
  let lo = 0;
  let hi = walls.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (walls[mid][0] < line || (walls[mid][0] === line && walls[mid][1] <= v)) lo = mid + 1;
    else hi = mid;
  }
  return lo > 0 && walls[lo - 1][0] === line && v <= walls[lo - 1][2];
}

function upTo(values, v) {
  let lo = 0;
  let hi = values.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (values[mid] <= v) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function placeWells(xs, ys, wx, wy) {
  const n = xs.length;
  const across = [];
  const along = [];
  const events = [];
  for (let i = 0; i < n; i++) {
    const p = (i + n - 1) % n;
    if (ys[p] === ys[i]) {
      const lo = Math.min(xs[p], xs[i]);
      const hi = Math.max(xs[p], xs[i]);
      across.push([ys[i], lo, hi]);
      events.push([lo, ys[i], 1], [hi, ys[i], -1]);
    } else {
      along.push([xs[i], Math.min(ys[p], ys[i]), Math.max(ys[p], ys[i])]);
    }
  }
  across.sort(byTwo);
  along.sort(byTwo);
  events.sort(byTwo);
  const levels = [...new Set(across.map((w) => w[0]))];
  const size = levels.length;
  const tree = new Int32Array(size + 1);
  const result = new Array(wx.length).fill(0);
  const order = wx.map((x, k) => k).sort((a, b) => wx[a] - wx[b]);
  let total = 0;
  let done = 0;
  for (const w of order) {
    const x = wx[w];
    const y = wy[w];
    while (done < events.length && events[done][0] <= x) {
      const sign = events[done][2];
      total += sign;
      for (let at = upTo(levels, events[done][1]); at <= size; at += at & -at) tree[at] += sign;
      done++;
    }
    if (touches(across, y, x) || touches(along, x, y)) {
      result[w] = 1;
      continue;
    }
    let below = 0;
    for (let at = upTo(levels, y); at > 0; at -= at & -at) below += tree[at];
    result[w] = (total - below) % 2 ? 2 : 0;
  }
  return result;
}

const n = data[0];
const xs = [];
const ys = [];
const wx = [];
const wy = [];
for (let i = 0; i < n; i++) {
  xs.push(data[2 + 2 * i]);
  ys.push(data[3 + 2 * i]);
}
for (let i = 2 + 2 * n; i < data.length; i += 2) {
  wx.push(data[i]);
  wy.push(data[i + 1]);
}
const words = ["OUT", "ON", "IN"];
console.log(placeWells(xs, ys, wx, wy).map((v) => words[v]).join("\n"));
