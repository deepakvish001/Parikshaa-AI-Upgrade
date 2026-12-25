const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cables holds [x, y, len]; reports holds [v, broken cable numbers]. Return the answers.
function farthestAfterCuts(n, cables, reports) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [x, y, len] of cables) {
    near[x].push([y, len]);
    near[y].push([x, len]);
  }
  const par = new Int32Array(n + 1);
  const far = new Float64Array(n + 1);
  const tin = new Int32Array(n + 1);
  const sz = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const headOf = new Int32Array(n + 1);
  const first = [1];
  for (let i = 0; i < first.length; i++) {
    const x = first[i];
    for (const [y, len] of near[x]) {
      if (y === par[x]) continue;
      par[y] = x;
      far[y] = far[x] + len;
      first.push(y);
    }
  }
  for (let i = n - 1; i > 0; i--) {
    const x = first[i];
    const p = par[x];
    sz[p] += sz[x];
    if (!heavy[p] || sz[heavy[p]] < sz[x]) heavy[p] = x;
  }
  const order = [];
  const stack = [1];
  headOf[1] = 1;
  while (stack.length) {
    const x = stack.pop();
    tin[x] = order.length;
    order.push(x);
    for (const [y] of near[x]) {
      if (y !== par[x] && y !== heavy[x]) {
        headOf[y] = y;
        stack.push(y);
      }
    }
    if (heavy[x]) {
      headOf[heavy[x]] = headOf[x];
      stack.push(heavy[x]);
    }
  }
  const dist = (u, v) => {
    let a = u;
    let b = v;
    while (headOf[a] !== headOf[b]) {
      if (tin[headOf[a]] < tin[headOf[b]]) [a, b] = [b, a];
      a = par[headOf[a]];
    }
    return far[u] + far[v] - 2 * far[tin[a] < tin[b] ? a : b];
  };
  let size = 1;
  while (size < n) size *= 2;
  const ends = new Array(2 * size).fill(null);
  for (let i = 0; i < n; i++) ends[size + i] = [order[i], order[i]];
  for (let node = size - 1; node > 0; node--) {
    const L = ends[2 * node];
    const R = ends[2 * node + 1];
    if (!L || !R) {
      ends[node] = L || R;
      continue;
    }
    const [a, b] = L;
    const [c, d] = R;
    let length = -1;
    for (const p of [L, R, [a, c], [a, d], [b, c], [b, d]]) {
      const x = dist(p[0], p[1]);
      if (x > length) {
        length = x;
        ends[node] = p;
      }
    }
  }
  return reports.map(([v, broken]) => {
    const cut = broken.map((j) => {
      const [x, y] = cables[j - 1];
      return par[y] === x ? y : x;
    });
    cut.sort((a, b) => tin[a] - tin[b]);
    let top = 1;
    for (const c of cut) if (tin[c] <= tin[v] && tin[v] < tin[c] + sz[c]) top = c;
    let start = tin[top];
    const stop = start + sz[top];
    const ranges = [];
    for (const c of cut) {
      if (start <= tin[c] && tin[c] < stop && c !== top) {
        ranges.push([start, tin[c]]);
        start = tin[c] + sz[c];
      }
    }
    ranges.push([start, stop]);
    let best = 0;
    const look = (node) => {
      best = Math.max(best, dist(v, ends[node][0]), dist(v, ends[node][1]));
    };
    for (const [a, b] of ranges) {
      for (let lo = a + size, hi = b + size; lo < hi; lo >>= 1, hi >>= 1) {
        if (lo & 1) look(lo++);
        if (hi & 1) look(--hi);
      }
    }
    return best;
  });
}

let at = 0;
const n = data[at++];
const q = data[at++];
const cables = [];
for (let j = 0; j < n - 1; j++) {
  cables.push(data.slice(at, at + 3));
  at += 3;
}
const reports = [];
for (let i = 0; i < q; i++) {
  const v = data[at++];
  const k = data[at++];
  reports.push([v, data.slice(at, at + k)]);
  at += k;
}
console.log(farthestAfterCuts(n, cables, reports).join("\n"));
