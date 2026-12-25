const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// leg i goes a[i] to b[i]; no two steep legs in a row. Return [shortest length, routes mod 1000000007] or [-1, 0].
function shortestWalk(n, a, b, len, steep) {
  const mod = 1000000007;
  const out = Array.from({ length: n + 1 }, () => []);
  const waiting = new Array(n + 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    out[a[i]].push(i);
    waiting[b[i]]++;
  }
  const dist = [new Array(n + 1).fill(Infinity), new Array(n + 1).fill(Infinity)];
  const ways = [new Array(n + 1).fill(0), new Array(n + 1).fill(0)];
  dist[0][1] = 0;
  ways[0][1] = 1;
  const order = [];
  for (let u = 1; u <= n; u++) if (waiting[u] === 0) order.push(u);
  for (let at = 0; at < order.length; at++) {
    const u = order[at];
    for (const i of out[u]) {
      const v = b[i];
      const h = steep[i];
      for (let last = 0; last < 2; last++) {
        if (ways[last][u] === 0 || (last && h)) continue;
        const total = dist[last][u] + len[i];
        if (total < dist[h][v]) {
          dist[h][v] = total;
          ways[h][v] = ways[last][u];
        } else if (total === dist[h][v]) {
          ways[h][v] = (ways[h][v] + ways[last][u]) % mod;
        }
      }
      if (--waiting[v] === 0) order.push(v);
    }
  }
  const best = Math.min(dist[0][n], dist[1][n]);
  if (best === Infinity) return [-1, 0];
  let count = 0;
  for (let t = 0; t < 2; t++) if (dist[t][n] === best) count = (count + ways[t][n]) % mod;
  return [best, count];
}

const n = data[0];
const m = data[1];
const a = [];
const b = [];
const len = [];
const steep = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + 4 * i]);
  b.push(data[3 + 4 * i]);
  len.push(data[4 + 4 * i]);
  steep.push(data[5 + 4 * i]);
}
const [best, count] = shortestWalk(n, a, b, len, steep);
console.log(best < 0 ? "-1" : `${best} ${count}`);
