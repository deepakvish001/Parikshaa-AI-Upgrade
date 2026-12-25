const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// corridors: array of [u, v]. Return a string of > and <, one per corridor.
function orientCorridors(n, corridors) {
  const m = corridors.length;
  const at = Array.from({ length: n + 1 }, () => []);
  const cross = [];
  corridors.forEach(([u, v], e) => {
    at[u].push(e);
    at[v].push(e);
    cross.push(u ^ v);
  });
  for (let door = 1; door <= n; door++) {
    if (at[door].length % 2 === 0) continue;
    at[0].push(cross.length);
    at[door].push(cross.length);
    cross.push(door);
  }
  const used = new Uint8Array(cross.length);
  const way = new Array(m).fill(">");
  const spot = new Int32Array(n + 1);
  for (let start = 0; start <= n; start++) {
    let x = start;
    while (true) {
      const row = at[x];
      while (spot[x] < row.length && used[row[spot[x]]]) spot[x]++;
      if (spot[x] === row.length) break;
      const e = row[spot[x]];
      used[e] = 1;
      if (e < m) way[e] = x === corridors[e][0] ? ">" : "<";
      x ^= cross[e];
    }
  }
  return way.join("");
}

const [n, m] = data;
const corridors = [];
for (let i = 0; i < m; i++) corridors.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(orientCorridors(n, corridors));
