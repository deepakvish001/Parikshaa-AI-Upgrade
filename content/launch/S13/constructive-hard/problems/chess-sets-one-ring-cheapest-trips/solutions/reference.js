const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a and b are 1-based, roads is a list of [u, v, c]. Return the trips [x, y, w] in order.
function cheapestTrips(n, a, b, roads) {
  const adj = Array.from({ length: n + 1 }, () => []);
  const out = Array.from({ length: n + 1 }, () => []);
  const waits = new Int32Array(n + 1);
  for (const [u, v, c] of roads) {
    adj[u].push([v, c]);
    adj[v].push([u, c]);
  }
  const send = (x, y, w) => {
    if (w < 0) [x, y, w] = [y, x, -w];
    if (w === 0) return;
    out[x].push([y, w]);
    waits[y]++;
  };
  const extra = a.map((value, i) => value - b[i]);
  const deg = adj.map((list) => list.length);
  const leaves = [];
  for (let v = 1; v <= n; v++) if (deg[v] === 1) leaves.push(v);
  for (let i = 0; i < leaves.length; i++) {
    const v = leaves[i];
    deg[v] = 0;
    for (const [u] of adj[v]) {
      if (deg[u] === 0) continue;
      send(v, u, extra[v]);
      extra[u] += extra[v];
      if (--deg[u] === 1) leaves.push(u);
    }
  }
  let start = 1;
  while (deg[start] === 0) start++;
  const ring = [];
  const flow = [];
  const saved = new Map();
  let v = start, before = 0, total = 0;
  do {
    const [u, c] = adj[v].find((e) => deg[e[0]] > 0 && e[0] !== before);
    total += extra[v];
    ring.push(v);
    flow.push(total);
    saved.set(total, (saved.get(total) || 0) + c);
    before = v;
    v = u;
  } while (v !== start);
  let shift = 0, most = 0;
  for (const [value, fee] of saved) if (fee > most) [shift, most] = [value, fee];
  ring.forEach((x, i) => send(x, ring[(i + 1) % ring.length], flow[i] - shift));
  const trips = [];
  const ready = [];
  for (let x = 1; x <= n; x++) if (waits[x] === 0) ready.push(x);
  for (let i = 0; i < ready.length; i++) {
    for (const [y, w] of out[ready[i]]) {
      trips.push([ready[i], y, w]);
      if (--waits[y] === 0) ready.push(y);
    }
  }
  return trips;
}

const n = data[0];
const a = [0, ...data.slice(1, n + 1)];
const b = [0, ...data.slice(n + 1, 2 * n + 1)];
const roads = [];
for (let i = 0, p = 2 * n + 1; i < n; i++, p += 3) roads.push([data[p], data[p + 1], data[p + 2]]);
const trips = cheapestTrips(n, a, b, roads);
console.log([trips.length, ...trips.map((t) => t.join(" "))].join("\n"));
