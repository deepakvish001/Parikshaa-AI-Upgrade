const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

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

// cables[i] = [u, v, c]. Return the 1-based numbers, in increasing order.
function usefulCables(n, cables) {
  const net = new Net(n + 1);
  for (const [u, v, c] of cables) net.add(u, v, c);
  net.flow(1, n);
  const reaches = new Array(n + 1).fill(false);
  reaches[n] = true;
  const q = [n];
  for (let h = 0; h < q.length; h++)
    for (const e of net.g[q[h]])
      if (net.cap[e ^ 1] > 0 && !reaches[net.to[e]]) {
        reaches[net.to[e]] = true;
        q.push(net.to[e]);
      }
  const answer = [];
  cables.forEach(([u, v], i) => {
    if (net.level[u] >= 0 && reaches[v]) answer.push(i + 1);
  });
  return answer;
}

const n = data[0];
const cables = [];
for (let i = 0; i < data[1]; i++) cables.push(data.slice(2 + 3 * i, 5 + 3 * i));
const answer = usefulCables(n, cables);
console.log(answer.length);
console.log(answer.join(" "));
