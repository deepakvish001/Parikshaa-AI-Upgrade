const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// belts[i] = [u, v] is belt i + 1. Return one count per day.
function countGroups(n, belts, queries) {
  const m = belts.length;
  const nextTo = Array.from({ length: n + 1 }, () => []);
  belts.forEach(([u, v], i) => {
    nextTo[u].push([v, i]);
    nextTo[v].push([u, i]);
  });
  const above = new Int32Array(n + 1), seen = new Uint8Array(n + 1), inTree = new Uint8Array(m);
  const order = [1];
  seen[1] = 1;
  for (let at = 0; at < order.length; at++) {
    for (const [v, i] of nextTo[order[at]]) {
      if (seen[v]) continue;
      seen[v] = 1;
      above[v] = i;
      inTree[i] = 1;
      order.push(v);
    }
  }
  const half = () => BigInt(Math.floor(Math.random() * 1073741824));
  const label = new Array(m).fill(0n), here = new Array(n + 1).fill(0n);
  belts.forEach(([u, v], i) => {
    if (inTree[i]) return;
    label[i] = (half() << 30n) | half();
    here[u] ^= label[i];
    here[v] ^= label[i];
  });
  for (let at = order.length - 1; at > 0; at--) {
    const u = order[at], i = above[u];
    label[i] = here[u];
    here[belts[i][0] + belts[i][1] - u] ^= here[u];
  }
  return queries.map((stopped) => {
    const basis = [];
    for (const belt of stopped) {
      let value = label[belt - 1];
      for (const other of basis) if ((value ^ other) < value) value ^= other;
      if (value) basis.push(value);
    }
    return 1 + stopped.length - basis.length;
  });
}

const n = data[0], m = data[1], q = data[2];
const belts = [];
for (let i = 0; i < m; i++) belts.push([data[3 + 2 * i], data[4 + 2 * i]]);
const queries = [];
for (let d = 0, at = 3 + 2 * m; d < q; d++) {
  queries.push(data.slice(at + 1, at + 1 + data[at]));
  at += data[at] + 1;
}
console.log(countGroups(n, belts, queries).join("\n"));
