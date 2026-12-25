const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// potters and pits are indexed from 1, roads is a list of [u, v]. Return [pairs, road number].
function worstRoad(n, potters, pits, roads) {
  const m = roads.length;
  const head = new Int32Array(n + 1), nxt = new Int32Array(2 * m + 2), to = new Int32Array(2 * m + 2);
  for (let i = 0; i < m; i++) {
    const [u, v] = roads[i];
    const e = 2 * i + 2;
    to[e] = v; nxt[e] = head[u]; head[u] = e;
    to[e + 1] = u; nxt[e + 1] = head[v]; head[v] = e + 1;
  }
  const allPotters = potters.reduce((s, x) => s + x, 0);
  const allPits = pits.reduce((s, x) => s + x, 0);
  const order = new Int32Array(n + 1), low = new Int32Array(n + 1), came = new Int32Array(n + 1);
  const at = head.slice();
  const stack = [1];
  let timer = 1, road = 0, best = 0;
  order[1] = low[1] = 1;
  while (stack.length > 0) {
    const x = stack[stack.length - 1];
    const e = at[x];
    if (e) {
      at[x] = nxt[e];
      const y = to[e], i = e >> 1;
      if (i === came[x]) continue;
      if (order[y]) low[x] = Math.min(low[x], order[y]);
      else {
        order[y] = low[y] = ++timer;
        came[y] = i;
        stack.push(y);
      }
      continue;
    }
    stack.pop();
    if (stack.length === 0) break;
    const up = stack[stack.length - 1];
    low[up] = Math.min(low[up], low[x]);
    potters[up] += potters[x];
    pits[up] += pits[x];
    if (low[x] > order[up]) {  // viz: check
      const p = potters[x], q = pits[x];
      const lost = p * (allPits - q) + (allPotters - p) * q;
      if (lost > best || (lost === best && lost > 0 && came[x] < road)) {
        best = lost;
        road = came[x];
      }
    }
  }
  return [best, road];
}

const n = data[0], m = data[1];
const potters = [0, ...data.slice(2, 2 + n)];
const pits = [0, ...data.slice(2 + n, 2 + 2 * n)];
const roads = [];
for (let i = 0; i < m; i++) roads.push([data[2 + 2 * n + 2 * i], data[3 + 2 * n + 2 * i]]);
console.log(worstRoad(n, potters, pits, roads).join(" "));
