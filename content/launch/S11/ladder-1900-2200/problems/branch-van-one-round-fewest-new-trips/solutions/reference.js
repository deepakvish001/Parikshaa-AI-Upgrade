const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// from[i] -> to[i] are the transfers. Return the extra trips as [start, end] pairs.
function addTrips(n, from, to) {
  const balance = new Int32Array(n + 1);
  const used = new Uint8Array(n + 1);
  const parent = new Int32Array(n + 1).map((_, i) => i);
  const root = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  for (let i = 0; i < from.length; i++) {
    balance[from[i]]++;
    balance[to[i]]--;
    used[from[i]] = used[to[i]] = 1;
    parent[root(from[i])] = root(to[i]);
  }
  const index = new Int32Array(n + 1).fill(-1);
  const some = [];
  const needStart = [];
  const needEnd = [];
  for (let x = 1; x <= n; x++) {
    if (!used[x]) continue;
    const r = root(x);
    if (index[r] < 0) {
      index[r] = some.length;
      some.push(x);
      needStart.push([]);
      needEnd.push([]);
    }
    for (let k = balance[x]; k < 0; k++) needStart[index[r]].push(x);
    for (let k = 0; k < balance[x]; k++) needEnd[index[r]].push(x);
  }
  const groups = some.length;
  const extra = [];
  if (groups > 1) {
    for (let i = 0; i < groups; i++) {
      const j = (i + 1) % groups;
      const a = needStart[i].length ? needStart[i].pop() : some[i];
      const b = needEnd[j].length ? needEnd[j].pop() : some[j];
      extra.push([a, b]);
    }
  }
  const starts = needStart.flat();
  const ends = needEnd.flat();
  for (let i = 0; i < starts.length; i++) extra.push([starts[i], ends[i]]);
  return extra;
}

const n = data[0];
const m = data[1];
const from = [];
const to = [];
for (let i = 0; i < m; i++) {
  from.push(data[2 + 2 * i]);
  to.push(data[3 + 2 * i]);
}
const extra = addTrips(n, from, to);
console.log([extra.length, ...extra.map((e) => e.join(" "))].join("\n"));
