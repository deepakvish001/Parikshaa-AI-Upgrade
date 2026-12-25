const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function winningCuts(n, u, v) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    near[u[i]].push(v[i]);
    near[v[i]].push(u[i]);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const box = order[i];
    for (const other of near[box])
      if (other !== parent[box]) {
        parent[other] = box;
        order.push(other);
      }
  }
  const value = new Int32Array(n + 1);
  const need = new Int32Array(n + 1).fill(-1);
  for (let i = n - 1; i > 0; i--) value[parent[order[i]]] ^= value[order[i]] + 1;
  need[1] = 0;
  let total = 0;
  for (let i = 1; i < n; i++) {
    const box = order[i];
    const top = parent[box];
    if (need[top] < 0) continue;
    const rest = value[top] ^ (value[box] + 1);
    if (rest === need[top]) total++;
    need[box] = (need[top] ^ rest) - 1;
  }
  return total;
}

const n = data[0];
const u = [];
const v = [];
for (let i = 0; i < n - 1; i++) {
  u.push(data[1 + 2 * i]);
  v.push(data[2 + 2 * i]);
}
console.log(winningCuts(n, u, v));
