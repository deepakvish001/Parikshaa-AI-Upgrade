const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function closestAges(n, parent, age) {
  const gen = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) gen[i] = gen[parent[i]] + 1;
  const order = [];
  for (let i = 1; i <= n; i++) order.push(i);
  order.sort((x, y) => gen[x] - gen[y] || age[x] - age[y]);
  let best = -1;
  for (let at = 1; at < n; at++) {
    const a = order[at - 1];
    const b = order[at];
    if (gen[a] === gen[b] && parent[a] !== parent[b] && (best < 0 || age[b] - age[a] < best)) best = age[b] - age[a];
  }
  return best;
}

const n = data[0];
const age = [0, ...data.slice(1, n + 1)];
const parent = [0, 0, ...data.slice(n + 1)];
console.log(closestAges(n, parent, age));
