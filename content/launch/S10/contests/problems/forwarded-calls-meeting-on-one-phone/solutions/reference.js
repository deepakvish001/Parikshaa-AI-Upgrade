const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lower(list, value) {
  let from = 0;
  let to = list.length;
  while (from < to) {
    const mid = (from + to) >> 1;
    if (list[mid] < value) from = mid + 1;
    else to = mid;
  }
  return from;
}

// forward[i] is where phone i forwards (forward[0] is unused). queries are [u, t].
function sharedRings(forward, queries) {
  const n = forward.length - 1;
  const waiting = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) waiting[forward[i]]++;
  const peeled = [];
  for (let i = 1; i <= n; i++) if (!waiting[i]) peeled.push(i);
  for (let at = 0; at < peeled.length; at++) {
    const y = forward[peeled[at]];
    if (--waiting[y] === 0) peeled.push(y);
  }
  const size = new Int32Array(n + 1).fill(1);
  const children = Array.from({ length: n + 1 }, () => []);
  for (const x of peeled) {
    size[forward[x]] += size[x];
    children[forward[x]].push(x);
  }
  const asked = Array.from({ length: n + 1 }, () => []);
  queries.forEach(([u], i) => asked[u].push(i));
  const depth = new Int32Array(n + 1);
  const key = new Int32Array(n + 1);
  const tin = new Int32Array(n + 1);
  const path = new Int32Array(n + 1);
  const levels = Array.from({ length: n + 1 }, () => []);
  const nodeAt = [];
  const target = new Int32Array(queries.length);
  const done = new Uint8Array(n + 1);
  let groups = 0;
  for (let start = 1; start <= n; start++) {
    if (!waiting[start] || done[start]) continue;
    const ring = [start];
    while (forward[ring[ring.length - 1]] !== start) ring.push(forward[ring[ring.length - 1]]);
    const length = ring.length;
    for (const x of ring) done[x] = 1;
    for (let place = 0; place < length; place++) {
      const stack = [ring[place]];
      while (stack.length) {
        const x = stack.pop();
        const d = depth[x];
        tin[x] = nodeAt.length;
        nodeAt.push(x);
        levels[d].push(tin[x]);
        path[d] = x;
        key[x] = groups + ((((place - d) % length) + length) % length);
        for (const i of asked[x]) if (queries[i][1] < d) target[i] = path[d - queries[i][1]];
        for (const c of children[x]) {
          depth[c] = d + 1;
          stack.push(c);
        }
      }
    }
    groups += length;
  }
  const same = Array.from({ length: groups }, () => []);
  for (const level of levels) for (const moment of level) same[key[nodeAt[moment]]].push(depth[nodeAt[moment]]);
  return queries.map(([u, t], i) => {
    const d = depth[u];
    if (t < d) {
      const v = target[i];
      return lower(levels[d], tin[v] + size[v]) - lower(levels[d], tin[v]);
    }
    return lower(same[key[u]], Math.min(t, n) + 1);
  });
}

const n = data[0];
const q = data[1];
const forward = [0, ...data.slice(2, 2 + n)];
const queries = [];
for (let i = 0, at = 2 + n; i < q; i++, at += 2) queries.push([data[at], data[at + 1]]);
console.log(sharedRings(forward, queries).join("\n"));
