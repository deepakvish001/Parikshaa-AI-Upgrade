const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function checkNotes(h, notes) {
  const n = h.length;
  const parent = new Int32Array(n + 1);
  const diff = new Array(n + 1).fill(0);
  const low = new Array(n + 1).fill(0);
  const high = [0, ...h];
  const size = new Int32Array(n + 1).fill(1);
  for (let v = 0; v <= n; v++) parent[v] = v;
  const find = (v) => {
    if (parent[v] === v) return v;
    const r = find(parent[v]);
    if (parent[v] !== r) diff[v] += diff[parent[v]];
    parent[v] = r;
    return r;
  };
  return notes.map(([x, y, d]) => {
    let a = find(x);
    let b = find(y);
    const px = diff[x];
    const py = diff[y];
    if (a === b) return py - px === d ? high[a] - low[a] + 1 : 0;
    let shift = px + d - py;
    if (size[a] < size[b]) {
      [a, b] = [b, a];
      shift = -shift;
    }
    const lo = Math.max(low[a], low[b] - shift);
    const hi = Math.min(high[a], high[b] - shift);
    if (lo > hi) return 0;
    parent[b] = a;
    diff[b] = shift;
    size[a] += size[b];
    low[a] = lo;
    high[a] = hi;
    return hi - lo + 1;
  });
}

const n = data[0];
const h = data.slice(2, 2 + n);
const notes = [];
for (let i = 2 + n; i + 2 < data.length; i += 3) notes.push([data[i], data[i + 1], data[i + 2]]);
console.log(checkNotes(h, notes).join("\n"));
