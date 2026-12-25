const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Street j joins u[j] and v[j], needs gear g[j] and takes t[j] seconds.
function fastestRide(n, m, u, v, g, t) {
  const ids = new Map();
  const place = [], links = [];
  const gearsAt = Array.from({ length: n + 1 }, () => []);
  const nodeOf = (x, y) => {
    const key = x * 200000 + y;
    let node = ids.get(key);
    if (node === undefined) {
      node = place.length;
      ids.set(key, node);
      place.push(x);
      links.push([]);
      gearsAt[x].push([y, node]);
    }
    return node;
  };
  for (let j = 0; j < m; j++) {
    const a = nodeOf(u[j], g[j]), b = nodeOf(v[j], g[j]);
    links[a].push([b, t[j]]);
    links[b].push([a, t[j]]);
  }
  for (const row of gearsAt) {
    row.sort((p, q) => p[0] - q[0]);
    for (let i = 1; i < row.length; i++) {
      const w = row[i][0] - row[i - 1][0];
      links[row[i][1]].push([row[i - 1][1], w]);
      links[row[i - 1][1]].push([row[i][1], w]);
    }
  }
  const heap = [];
  const push = (d, x) => {
    let i = heap.length;
    heap.push(null);
    while (i > 0 && heap[(i - 1) >> 1][0] > d) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = [d, x];
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      let i = 0;
      while (2 * i + 1 < heap.length) {
        let c = 2 * i + 1;
        if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
        if (heap[c][0] >= last[0]) break;
        heap[i] = heap[c];
        i = c;
      }
      heap[i] = last;
    }
    return top;
  };
  const best = new Array(place.length).fill(Infinity);
  for (const [, node] of gearsAt[1]) {
    best[node] = 0;
    push(0, node);
  }
  while (heap.length) {
    const [d, x] = pop();
    if (d > best[x]) continue;
    if (place[x] === n) return d;
    for (const [y, w] of links[x]) {
      if (d + w < best[y]) {
        best[y] = d + w;
        push(d + w, y);
      }
    }
  }
  return -1;
}

const n = data[0], m = data[1];
const u = [], v = [], g = [], t = [];
for (let j = 0; j < m; j++) {
  u.push(data[2 + 4 * j]);
  v.push(data[3 + 4 * j]);
  g.push(data[4 + 4 * j]);
  t.push(data[5 + 4 * j]);
}
console.log(String(fastestRide(n, m, u, v, g, t)));
