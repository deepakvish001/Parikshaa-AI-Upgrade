const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// now: string of 0 and 1. rules: array of [u, v], at least one true. Return the levers to move.
function smallestChange(n, now, rules) {
  const forces = Array.from({ length: n }, () => []);
  const pairs = [];
  for (const [u, v] of rules) {
    const a = Math.abs(u) - 1;
    const b = Math.abs(v) - 1;
    const first = u > 0 === (now[a] === "1");
    const second = v > 0 === (now[b] === "1");
    if (first && second) pairs.push([a, b]);
    else if (first) forces[a].push(b);
    else forces[b].push(a);
  }
  const index = new Int32Array(n);
  const low = new Int32Array(n);
  const group = new Int32Array(n).fill(-1);
  const edge = new Int32Array(n);
  const st = [];
  const path = [];
  const members = [];
  let clock = 0;
  for (let root = 0; root < n; root++) {
    if (index[root]) continue;
    path.push(root);
    while (path.length) {
      const x = path[path.length - 1];
      if (!index[x]) {
        index[x] = low[x] = ++clock;
        st.push(x);
      }
      if (edge[x] < forces[x].length) {
        const y = forces[x][edge[x]++];
        if (!index[y]) path.push(y);
        else if (group[y] < 0) low[x] = Math.min(low[x], index[y]);
        continue;
      }
      path.pop();
      if (path.length) low[path[path.length - 1]] = Math.min(low[path[path.length - 1]], low[x]);
      if (low[x] === index[x]) {
        const found = [];
        let y;
        do {
          y = st.pop();
          group[y] = members.length;
          found.push(y);
        } while (y !== x);
        found.sort((p, q) => p - q);
        members.push(found);
      }
    }
  }
  const usable = members.map(() => true);
  for (let x = 0; x < n; x++) for (const y of forces[x]) if (group[x] !== group[y]) usable[group[x]] = false;
  for (const [a, b] of pairs) if (group[a] === group[b]) usable[group[a]] = false;
  let best = null;
  members.forEach((found, g) => {
    if (!usable[g]) return;
    if (!best || found.length < best.length || (found.length === best.length && found[0] < best[0])) best = found;
  });
  return best ? best.map((x) => x + 1) : [];
}

const n = Number(data[0]);
const m = Number(data[1]);
const rules = [];
for (let i = 0; i < m; i++) rules.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
const levers = smallestChange(n, data[2], rules);
console.log(levers.length);
if (levers.length) console.log(levers.join(" "));
