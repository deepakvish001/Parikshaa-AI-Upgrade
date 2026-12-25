const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cost[p] holds the K + 1 costs of patch p, patches numbered row by row.
function minCost(R, C, K, T, W, cost) {
  const nodes = 2 + R * C * K, INF = 1000000000;
  const head = new Int32Array(nodes).fill(-1), nxt = [], to = [], cap = [];
  const half = (a, b, c) => { to.push(b); cap.push(c); nxt.push(head[a]); head[a] = to.length - 1; };
  const link = (a, b, there, back) => { half(a, b, there); half(b, a, back); };
  const shift = T - K;
  let base = 0;
  for (let p = 0; p < R * C; p++) {
    const black = (Math.floor(p / C) + (p % C)) % 2 === 1;
    for (let x = 0; x <= K; x++) {
      const from = x === 0 ? 0 : 2 + p * K + x - 1;
      const target = x === K ? 1 : 2 + p * K + x;
      link(from, target, cost[p][black ? K - x : x], 0);
    }
    for (let t = 1; t < K; t++) link(2 + p * K + t, 2 + p * K + t - 1, INF, 0);
  }
  for (let p = 0; p < R * C; p++) {
    for (let side = 0; side < 2; side++) {
      if (side === 0 && (p % C) + 1 >= C) continue;
      if (side === 1 && p + C >= R * C) continue;
      const q = side === 0 ? p + 1 : p + C;
      const odd = (Math.floor(p / C) + (p % C)) % 2 === 1;
      const a = odd ? q : p, b = odd ? p : q;
      for (let t = -2 * K; t <= 3 * K; t++) {
        const u = t <= 0 ? 0 : t > K ? 1 : 2 + a * K + t - 1;
        const v = t - shift <= 0 ? 0 : t - shift > K ? 1 : 2 + b * K + t - shift - 1;
        if (u === v) continue;
        if (u < 2 && v < 2) base += W;
        else link(u, v, W, W);
      }
    }
  }
  const level = new Int32Array(nodes), pointer = new Int32Array(nodes), order = new Int32Array(nodes);
  const push = (at, limit) => {
    if (at === 1) return limit;
    for (; pointer[at] >= 0; pointer[at] = nxt[pointer[at]]) {
      const e = pointer[at];
      if (cap[e] > 0 && level[to[e]] === level[at] - 1) {
        const got = push(to[e], Math.min(limit, cap[e]));
        if (got > 0) {
          cap[e] -= got;
          cap[e ^ 1] += got;
          return got;
        }
      }
    }
    level[at] = -1;
    return 0;
  };
  let flow = 0;
  for (;;) {
    level.fill(-1);
    level[1] = 0;
    order[0] = 1;
    let count = 1;
    for (let h = 0; h < count; h++) {
      const at = order[h];
      for (let e = head[at]; e >= 0; e = nxt[e]) {
        if (level[to[e]] < 0 && cap[e ^ 1] > 0) {
          level[to[e]] = level[at] + 1;
          order[count++] = to[e];
        }
      }
    }
    if (level[0] < 0) return base + flow;
    pointer.set(head);
    for (let got = push(0, INF); got > 0; got = push(0, INF)) flow += got;
  }
}

const [R, C, K, T, W] = data;
const cost = [];
for (let p = 0; p < R * C; p++) cost.push(data.slice(5 + p * (K + 1), 5 + (p + 1) * (K + 1)));
console.log(minCost(R, C, K, T, W, cost));
