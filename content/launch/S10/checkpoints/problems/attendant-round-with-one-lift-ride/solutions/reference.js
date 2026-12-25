const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges is a list of [u, v]. Return n answers, for the desk at 1, 2, ..., n.
function leastWalk(n, edges, waiting) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    near[u].push(v);
    near[v].push(u);
  }
  const spread = (sources) => {
    const dist = new Int32Array(n + 1).fill(-1);
    const parent = new Int32Array(n + 1);
    const order = sources.slice();
    for (const v of sources) dist[v] = 0;
    for (let head = 0; head < order.length; head++) {
      const v = order[head];
      for (const w of near[v]) {
        if (dist[w] < 0) {
          dist[w] = dist[v] + 1;
          parent[w] = v;
          order.push(w);
        }
      }
    }
    return { dist, order, parent };
  };
  const farthest = (value, skip) => {
    let best = waiting[0] !== skip ? waiting[0] : waiting[waiting.length - 1];
    for (const b of waiting) if (b !== skip && value[b] > value[best]) best = b;
    return best;
  };
  const reach = spread([waiting[0]]).dist;
  const first = farthest(reach, 0);
  const { dist: fromFirst, order, parent } = spread([first]);
  const second = farthest(fromFirst, 0);
  const needed = new Uint8Array(n + 1);
  for (const v of waiting) needed[v] = 1;
  for (let i = n - 1; i > 0; i--) if (needed[order[i]]) needed[parent[order[i]]] = 1;
  const core = [];
  for (let v = 1; v <= n; v++) if (needed[v]) core.push(v);
  const nearCore = spread(core).dist;
  const join = new Int32Array(n + 1);
  const value = new Int32Array(n + 1);
  for (const fromEnd of [fromFirst, spread([second]).dist]) {
    for (let v = 1; v <= n; v++) value[v] = reach[v] + fromEnd[v];
    const one = farthest(value, 0);
    const fromOne = spread([one]).dist;
    for (let v = 1; v <= n; v++) value[v] = fromOne[v] + fromEnd[v];
    const two = waiting.length > 1 ? farthest(value, one) : one;
    const fromTwo = spread([two]).dist;
    for (let s = 1; s <= n; s++) {
      const other = Math.max(fromOne[s] + fromEnd[one], fromTwo[s] + fromEnd[two]);
      join[s] = Math.max(join[s], (fromEnd[s] + other) >> 1);
    }
  }
  const out = [];
  for (let s = 1; s <= n; s++) out.push(2 * (core.length - 1 + nearCore[s]) - join[s]);
  return out;
}

const n = data[0];
const edges = [];
for (let i = 0; i < n - 1; i++) edges.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(leastWalk(n, edges, data.slice(2 * n)).join(" "));
