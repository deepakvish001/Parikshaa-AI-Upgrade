const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i] is the degree of lighthouse i+1. Return the cables as [u, v] pairs, or [] when impossible.
function cableTree(d, D) {
  const n = d.length;
  if (d.reduce((a, b) => a + b, 0) !== 2 * n - 2) return [];
  if (n === 2) return D === 1 ? [[1, 2]] : [];
  const inner = [], leaves = [];
  for (let i = 1; i <= n; i++) (d[i - 1] > 1 ? inner : leaves).push(i);
  inner.sort((a, b) => d[b - 1] - d[a - 1]);
  if (D < 2 || D > inner.length + 1) return [];
  const places = [];
  for (let p = 1; p < D; p++) places.push(p);
  places.sort((a, b) => Math.min(b, D - b) - Math.min(a, D - a));
  const path = new Array(D).fill(0);
  for (let i = 0; i < D - 1; i++) path[places[i]] = inner[i];
  const cables = [];
  for (let p = 1; p + 1 < D; p++) cables.push([path[p], path[p + 1]]);
  const free = Array.from({ length: D }, () => []);
  for (let p = 1; p < D; p++) {
    const v = path[p];
    for (let k = (p > 1) + (p < D - 1); k < d[v - 1]; k++) free[Math.min(p, D - p) - 1].push(v);
  }
  let room = D - 1;
  for (let i = D - 1; i < inner.length; i++) {
    const v = inner[i];
    while (room > 0 && free[room].length === 0) room--;
    if (room === 0) return [];
    cables.push([free[room].pop(), v]);
    for (let k = 1; k < d[v - 1]; k++) free[room - 1].push(v);
  }
  let next = 0;
  for (const row of free) for (const v of row) cables.push([v, leaves[next++]]);
  return cables;
}

const cables = cableTree(data.slice(2), data[1]);
if (cables.length === 0) console.log("NO");
else console.log(["YES", ...cables.map((c) => c.join(" "))].join("\n"));
