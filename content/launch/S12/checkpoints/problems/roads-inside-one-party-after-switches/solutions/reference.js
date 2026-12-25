const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// party[0] is unused. Return the number of friendly roads after each change [v, p].
function friendlyRoads(party, roads, changes) {
  const n = party.length - 1;
  const near = Array.from({ length: n + 1 }, () => []);
  const bigs = Array.from({ length: n + 1 }, () => []);
  const table = new Array(n + 1).fill(null);
  for (const [u, v] of roads) {
    near[u].push(v);
    near[v].push(u);
  }
  const limit = Math.floor(Math.sqrt(roads.length));
  for (let v = 1; v <= n; v++)
    if (near[v].length > limit) {
      table[v] = new Int32Array(51);
      for (const u of near[v]) {
        table[v][party[u]]++;
        bigs[u].push(v);
      }
    }
  let same = 0;
  for (const [u, v] of roads) if (party[u] === party[v]) same++;
  const out = [];
  for (const [v, p] of changes) {
    const old = party[v];
    let gain = 0;
    if (table[v]) {
      gain = table[v][p] - table[v][old];
    } else {
      for (const u of near[v]) gain += (party[u] === p) - (party[u] === old);
    }
    same += gain;
    party[v] = p;
    for (const u of bigs[v]) {
      table[u][old]--;
      table[u][p]++;
    }
    out.push(same);
  }
  return out;
}

const [n, m, q] = data;
const party = [0, ...data.slice(3, 3 + n)];
let at = 3 + n;
const roads = [];
for (let i = 0; i < m; i++, at += 2) roads.push([data[at], data[at + 1]]);
const changes = [];
for (let i = 0; i < q; i++, at += 2) changes.push([data[at], data[at + 1]]);
console.log(friendlyRoads(party, roads, changes).join("\n"));
