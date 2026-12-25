const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function maxFlow(head, to, cap, source, sink) {
  const n = head.length;
  let total = 0;
  for (;;) {
    const level = new Int32Array(n).fill(-1);
    level[source] = 0;
    const queue = [source];
    for (let h = 0; h < queue.length; h++) {
      const u = queue[h];
      for (const e of head[u]) {
        if (cap[e] > 0 && level[to[e]] < 0) {
          level[to[e]] = level[u] + 1;
          queue.push(to[e]);
        }
      }
    }
    if (level[sink] < 0) return total;
    const start = new Int32Array(n);
    const push = (u, most) => {
      if (u === sink) return most;
      for (; start[u] < head[u].length; start[u]++) {
        const e = head[u][start[u]];
        const v = to[e];
        if (cap[e] > 0 && level[v] === level[u] + 1) {
          const got = push(v, Math.min(most, cap[e]));
          if (got > 0) {
            cap[e] -= got;
            cap[e ^ 1] += got;
            return got;
          }
        }
      }
      level[u] = -1;
      return 0;
    };
    for (let got = push(source, Infinity); got > 0; got = push(source, Infinity)) total += got;
  }
}

// Every table is flat, row by row: day and night have R*C numbers, right R*(C-1), down (R-1)*C, corner (R-1)*(C-1).
function cheapestPlan(R, C, day, night, right, down, corner) {
  const head = Array.from({ length: R * C + 2 }, () => []);
  const to = [];
  const cap = [];
  const link = (u, v, forward, backward) => {
    head[u].push(to.length);
    to.push(v);
    cap.push(forward);
    head[v].push(to.length);
    to.push(u);
    cap.push(backward);
  };
  const source = R * C;
  const sink = R * C + 1;
  let base = 0;
  for (let i = 0; i < R; i++) {
    for (let j = 0; j < C; j++) {
      const v = i * C + j;
      let zero = day[v];
      let one = night[v];
      if ((i + j) % 2) [zero, one] = [one, zero];
      const low = Math.min(zero, one);
      base += low;
      if (one > low) link(source, v, one - low, 0);
      if (zero > low) link(v, sink, zero - low, 0);
      if (j + 1 < C) link(v, v + 1, right[i * (C - 1) + j], right[i * (C - 1) + j]);
      if (i + 1 < R) link(v, v + C, down[v], down[v]);
      if (i + 1 < R && j + 1 < C) {
        const w = corner[i * (C - 1) + j];
        link(v, v + C + 1, w, w);
        link(v + 1, v + C, w, w);
      }
    }
  }
  return base + maxFlow(head, to, cap, source, sink);
}

const [R, C] = data;
let at = 2;
const tables = [R * C, R * C, R * (C - 1), (R - 1) * C, (R - 1) * (C - 1)].map((size) => data.slice(at, (at += size)));
console.log(cheapestPlan(R, C, ...tables));
