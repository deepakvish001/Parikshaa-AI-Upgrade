const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function maxFlow(graph, source, sink) {
  const level = new Int32Array(graph.length);
  const pointer = new Int32Array(graph.length);
  const push = (u, limit) => {
    if (u === sink) return limit;
    for (; pointer[u] < graph[u].length; pointer[u]++) {
      const e = graph[u][pointer[u]];
      if (e.cap > 0 && level[e.to] === level[u] + 1) {
        const sent = push(e.to, Math.min(limit, e.cap));
        if (sent > 0) {
          e.cap -= sent;
          e.back.cap += sent;
          return sent;
        }
      }
    }
    return 0;
  };
  let total = 0;
  for (;;) {
    level.fill(-1);
    level[source] = 0;
    const order = [source];
    for (let k = 0; k < order.length; k++)
      for (const e of graph[order[k]])
        if (e.cap > 0 && level[e.to] < 0) {
          level[e.to] = level[order[k]] + 1;
          order.push(e.to);
        }
    if (level[sink] < 0) return total;
    pointer.fill(0);
    for (let sent = push(source, 1e9); sent > 0; sent = push(source, 1e9)) total += sent;
  }
}

// return the largest score over all sets of on cells
function bestScore(h, w, P, Q, v) {
  const source = h * w;
  const sink = h * w + 1;
  const graph = Array.from({ length: h * w + 2 }, () => []);
  const add = (a, b, c) => {
    const forward = { to: b, cap: c, back: null };
    const backward = { to: a, cap: 0, back: forward };
    forward.back = backward;
    graph[a].push(forward);
    graph[b].push(backward);
  };
  let constant = 0;
  const cost = new Array(h * w).fill(0);
  for (let r = 0; r < h; r++)
    for (let c = 0; c < w; c++) {
      const here = r * w + c;
      const black = (r + c) % 2 === 1;
      if (black) {
        constant -= v[r][c];
        cost[here] += v[r][c];
      } else {
        cost[here] -= v[r][c];
      }
      for (const [x, y] of [[r, c + 1], [r + 1, c]])
        if (x < h && y < w) {
          if (black) add(x * w + y, here, P);
          else add(here, x * w + y, P);
        }
      for (const y of [c - 1, c + 1])
        if (r + 1 < h && y >= 0 && y < w) {
          const there = (r + 1) * w + y;
          if (black) {
            constant -= Q;
            cost[here] += Q;
            add(there, here, Q);
          } else {
            cost[here] -= Q;
            add(here, there, Q);
          }
        }
    }
  for (let here = 0; here < h * w; here++) {
    if (cost[here] > 0) add(here, sink, cost[here]);
    else {
      constant += cost[here];
      add(source, here, -cost[here]);
    }
  }
  return -(constant + maxFlow(graph, source, sink));
}

const [h, w, P, Q] = data;
const v = Array.from({ length: h }, (_, r) => data.slice(4 + r * w, 4 + (r + 1) * w));
console.log(String(bestScore(h, w, P, Q, v)));
