const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] is the group around group i, for i = 2..n. Return one group per team.
function homeGroups(n, parent, teams) {
  const depth = new Int32Array(n + 1), head = new Int32Array(n + 1), heavy = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  for (let i = 2; i <= n; i++) depth[i] = depth[parent[i]] + 1;
  for (let i = n; i > 1; i--) {
    const p = parent[i];
    size[p] += size[i];
    if (heavy[p] === 0 || size[i] > size[heavy[p]]) heavy[p] = i;
  }
  for (let i = 1; i <= n; i++) head[i] = i > 1 && heavy[parent[i]] === i ? head[parent[i]] : i;
  const common = (a, b) => {
    if (a === 0 || b === 0) return a + b;
    while (head[a] !== head[b]) {
      if (depth[head[a]] > depth[head[b]]) a = parent[head[a]];
      else b = parent[head[b]];
    }
    return depth[a] < depth[b] ? a : b;
  };
  return teams.map((team) => {
    const k = team.length;
    const after = new Int32Array(k + 1);
    for (let i = k - 1; i >= 0; i--) after[i] = common(team[i], after[i + 1]);
    let before = 0, best = 0;
    for (let i = 0; i < k; i++) {
      const group = common(before, after[i + 1]);
      if (best === 0 || depth[group] > depth[best] || (depth[group] === depth[best] && group < best)) best = group;
      before = common(before, team[i]);
    }
    return best;
  });
}

const n = data[0], q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const teams = [];
for (let t = 0; t < q; t++) {
  const k = data[at];
  teams.push(data.slice(at + 1, at + 1 + k));
  at += k + 1;
}
console.log(homeGroups(n, parent, teams).join("\n"));
