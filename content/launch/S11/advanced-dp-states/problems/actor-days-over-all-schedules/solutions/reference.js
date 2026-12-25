const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function actorDays(n, rules, actors) {
  const size = 1 << n;
  const need = new Array(n).fill(0);
  for (const [u, v] of rules) need[v - 1] |= 1 << (u - 1);
  const reach = new Float64Array(size);
  const finish = new Float64Array(size);
  const through = new Float64Array(size);
  reach[0] = 1;
  for (let mask = 0; mask < size; mask++) {
    if (!reach[mask]) continue;
    for (let v = 0; v < n; v++)
      if (!((mask >> v) & 1) && (mask & need[v]) === need[v]) reach[mask | (1 << v)] += reach[mask];
  }
  finish[size - 1] = 1;
  for (let mask = size - 1; mask >= 0; mask--) {
    if (!reach[mask]) continue;
    for (let v = 0; v < n; v++)
      if (!((mask >> v) & 1) && (mask & need[v]) === need[v]) finish[mask] += finish[mask | (1 << v)];
    through[mask] = reach[mask] * finish[mask];
  }
  const inside = through.slice();
  const around = through.slice();
  for (let v = 0; v < n; v++)
    for (let mask = 0; mask < size; mask++)
      if ((mask >> v) & 1) {
        inside[mask] += inside[mask ^ (1 << v)];
        around[mask ^ (1 << v)] += around[mask];
      }
  const base = reach[size - 1] * (n + 2);
  return actors.map((scenes) => {
    let have = 0;
    for (const s of scenes) have |= 1 << (s - 1);
    return base - inside[size - 1 - have] - around[have];
  });
}

const [n, r, q] = data;
const rules = [];
for (let i = 0; i < r; i++) rules.push([data[3 + 2 * i], data[4 + 2 * i]]);
let at = 3 + 2 * r;
const actors = [];
for (let i = 0; i < q; i++) {
  actors.push(data.slice(at + 1, at + 1 + data[at]));
  at += data[at] + 1;
}
console.log(actorDays(n, rules, actors).join("\n"));
