const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// to[i] is where the trail from clearing i leads (1-based). Return one answer per [a, b].
function firstMeet(n, to, queries) {
  const indeg = new Int32Array(n + 1), depth = new Int32Array(n + 1);
  const loop = new Int32Array(n + 1), place = new Int32Array(n + 1), len = new Int32Array(n + 1);
  for (let v = 1; v <= n; v++) indeg[to[v]]++;
  const order = [];
  for (let v = 1; v <= n; v++) if (indeg[v] === 0) order.push(v);
  for (let i = 0; i < order.length; i++) {
    const w = to[order[i]];
    if (--indeg[w] === 0) order.push(w);
  }
  for (let v = 1; v <= n; v++) {
    if (indeg[v] > 0 && loop[v] === 0) {
      let u = v, k = 0;
      while (loop[u] === 0) {
        loop[u] = v;
        place[u] = k++;
        u = to[u];
      }
      len[v] = k;
    }
  }
  for (let i = order.length - 1; i >= 0; i--) {
    const v = order[i];
    depth[v] = depth[to[v]] + 1;
    loop[v] = loop[to[v]];
    place[v] = place[to[v]];
  }
  const up = [Int32Array.from(to)];
  for (let j = 1; j < 17; j++) {
    const last = up[j - 1];
    up.push(last.map((x) => last[x]));
  }
  const walk = (v, steps) => {
    for (let j = 0; steps > 0; j++, steps >>= 1) if (steps & 1) v = up[j][v];
    return v;
  };
  return queries.map(([a, b]) => {
    if (loop[a] !== loop[b]) return -1;
    const da = depth[a], db = depth[b];
    const early = db - da;
    if (early >= 0 && early < da && walk(a, early) === walk(b, 2 * early)) return early;
    const length = len[loop[a]];
    const start = Math.max(da, (db + 1) >> 1);
    const want = place[a] - da - (place[b] - db);
    return start + ((((want - start) % length) + length) % length);
  });
}

const n = data[0], q = data[1];
const to = [0, ...data.slice(2, n + 2)];
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[n + 2 + 2 * i], data[n + 3 + 2 * i]]);
console.log(firstMeet(n, to, queries).join("\n"));
