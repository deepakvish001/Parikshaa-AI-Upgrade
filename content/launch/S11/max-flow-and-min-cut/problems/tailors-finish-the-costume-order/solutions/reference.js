const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Net {
  constructor(n) {
    this.g = Array.from({ length: n }, () => []);
    this.to = [];
    this.cap = [];
    this.level = [];
  }
  add(u, v, c, back = 0) {
    const e = this.to.length;
    this.g[u].push(e);
    this.to.push(v);
    this.cap.push(c);
    this.g[v].push(e + 1);
    this.to.push(u);
    this.cap.push(back);
    return e;
  }
  flow(s, t) {
    const { g, to, cap } = this;
    const n = g.length;
    let total = 0;
    for (;;) {
      const level = new Int32Array(n).fill(-1);
      level[s] = 0;
      const q = [s];
      for (let h = 0; h < q.length; h++)
        for (const e of g[q[h]])
          if (cap[e] > 0 && level[to[e]] < 0) {
            level[to[e]] = level[q[h]] + 1;
            q.push(to[e]);
          }
      this.level = level;
      if (level[t] < 0) return total;
      const it = new Int32Array(n);
      const path = [];
      let u = s;
      for (;;) {
        if (u === t) {
          let f = Infinity;
          for (const e of path) f = Math.min(f, cap[e]);
          for (const e of path) {
            cap[e] -= f;
            cap[e ^ 1] += f;
          }
          total += f;
          path.length = 0;
          u = s;
          continue;
        }
        const edges = g[u];
        let i = it[u];
        while (i < edges.length && !(cap[edges[i]] > 0 && level[to[edges[i]]] === level[u] + 1)) i++;
        it[u] = i;
        if (i < edges.length) {
          path.push(edges[i]);
          u = to[edges[i]];
        } else if (u === s) {
          break;
        } else {
          level[u] = -1;
          u = to[path.pop() ^ 1];
          it[u]++;
        }
      }
    }
  }
}

// Return the earliest minute by which all pieces can be finished, or -1.
function earliestMinute(need, ready, per, can) {
  const k = need.length, w = ready.length;
  const total = need.reduce((a, b) => a + b, 0);
  for (let j = 0; j < k; j++) if (can.every((row) => row[j] === "0")) return -1;
  const enough = (minute) => {
    const net = new Net(w + k + 2);
    const sink = w + k + 1;
    for (let i = 0; i < w; i++) {
      const pieces = Math.floor(Math.max(0, minute - ready[i]) / per[i]);
      net.add(0, 1 + i, Math.min(pieces, total));
      for (let j = 0; j < k; j++) if (can[i][j] === "1") net.add(1 + i, 1 + w + j, total);
    }
    for (let j = 0; j < k; j++) net.add(1 + w + j, sink, need[j]);
    return net.flow(0, sink) === total;
  };
  let lo = 0;
  let hi = Math.max(...ready.map((a, i) => a + per[i] * total));
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (enough(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

const k = Number(data[0]), w = Number(data[1]);
const need = data.slice(2, 2 + k).map(Number);
const rows = data.slice(2 + k);
const ready = [], per = [], can = [];
for (let i = 0; i < w; i++) {
  ready.push(Number(rows[3 * i]));
  per.push(Number(rows[3 * i + 1]));
  can.push(rows[3 * i + 2]);
}
console.log(earliestMinute(need, ready, per, can));
