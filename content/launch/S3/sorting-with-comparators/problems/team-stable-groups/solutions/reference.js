const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const name = [], team = [], rating = [];
for (let i = 0; i < n; i++) {
  name.push(data[1 + 3 * i]);
  team.push(data[2 + 3 * i]);
  rating.push(Number(data[3 + 3 * i]));
}
// Sort 1: by team, then position. Array.prototype.sort is stable (ES2019), but the position is
// written out anyway so the rule is complete.
const byTeam = [...Array(n).keys()].sort((a, b) => (team[a] < team[b] ? -1 : team[a] > team[b] ? 1 : a - b));
const first = new Array(n);
let start = 0;
for (let k = 0; k < n; k++) {
  const i = byTeam[k];
  if (k === 0 || team[i] !== team[byTeam[k - 1]]) start = i;
  first[i] = start;
}
// Sort 2: first position small first, rating big first, then position (no reliance on stability).
const order = [...Array(n).keys()].sort((a, b) => first[a] - first[b] || rating[b] - rating[a] || a - b);
process.stdout.write(order.map((i) => name[i]).join("\n") + "\n");
