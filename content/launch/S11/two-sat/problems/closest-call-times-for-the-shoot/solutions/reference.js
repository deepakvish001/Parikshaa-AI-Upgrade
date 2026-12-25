const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Component number of every node; a component is numbered after all the ones it reaches.
function components(nodes, m, tail, head) {
  const start = new Int32Array(nodes + 1);
  const to = new Int32Array(m);
  for (let e = 0; e < m; e++) start[tail[e] + 1]++;
  for (let u = 0; u < nodes; u++) start[u + 1] += start[u];
  const edge = start.slice();
  for (let e = 0; e < m; e++) to[edge[tail[e]]++] = head[e];
  edge.set(start);
  const seen = new Int32Array(nodes);
  const low = new Int32Array(nodes);
  const comp = new Int32Array(nodes).fill(-1);
  const held = new Int32Array(nodes);
  const work = new Int32Array(nodes);
  let timer = 0;
  let parts = 0;
  let kept = 0;
  for (let root = 0; root < nodes; root++) {
    if (seen[root]) continue;
    let depth = 0;
    work[depth++] = root;
    while (depth > 0) {
      const u = work[depth - 1];
      if (!seen[u]) {
        seen[u] = low[u] = ++timer;
        held[kept++] = u;
      }
      if (edge[u] < start[u + 1]) {
        const v = to[edge[u]++];
        if (!seen[v]) work[depth++] = v;
        else if (comp[v] < 0 && seen[v] < low[u]) low[u] = seen[v];
        continue;
      }
      depth--;
      if (depth > 0 && low[u] < low[work[depth - 1]]) low[work[depth - 1]] = low[u];
      if (low[u] === seen[u]) {
        let w;
        do {
          w = held[--kept];
          comp[w] = parts;
        } while (w !== u);
        parts++;
      }
    }
  }
  return comp;
}

// times[i] = [x, y] of actor i + 1; bans holds [a, p, b, q]. Return the smallest spread, or -1.
function closestCallTimes(n, times, bans) {
  const points = [];
  for (let i = 0; i < n; i++) for (let p = 0; p < 2; p++) points.push([times[i][p], 2 * i + p]);
  points.sort((s, t) => s[0] - t[0] || s[1] - t[1]);
  const fixed = 2 * bans.length;
  const tail = new Int32Array(fixed + 2 * n);
  const head = new Int32Array(fixed + 2 * n);
  let e = 0;
  for (const [a, p, b, q] of bans) {
    const first = 2 * a + p - 3;
    const second = 2 * b + q - 3;
    tail[e] = first;
    head[e++] = second ^ 1;
    tail[e] = second;
    head[e++] = first ^ 1;
  }
  const inside = new Int32Array(2 * n);
  const openCount = new Int32Array(n);
  const satisfiable = () => {
    let m = fixed;
    for (let v = 0; v < 2 * n; v++)
      if (!inside[v]) {
        tail[m] = v;
        head[m++] = v ^ 1;
      }
    const comp = components(2 * n, m, tail, head);
    for (let i = 0; i < n; i++) if (comp[2 * i] === comp[2 * i + 1]) return false;
    return true;
  };
  let present = 0;
  let best = -1;
  let left = 0;
  for (const [value, v] of points) {
    inside[v] = 1;
    if (++openCount[v >> 1] === 1) present++;
    while (present === n && satisfiable()) {
      const [start, u] = points[left];
      if (best < 0 || value - start < best) best = value - start;
      left++;
      inside[u] = 0;
      if (--openCount[u >> 1] === 0) present--;
    }
  }
  return best;
}

const n = data[0];
const m = data[1];
const times = [];
for (let i = 0; i < n; i++) times.push([data[2 + 2 * i], data[3 + 2 * i]]);
const bans = [];
for (let i = 0; i < m; i++) bans.push(data.slice(2 + 2 * n + 4 * i, 6 + 2 * n + 4 * i));
console.log(closestCallTimes(n, times, bans));
