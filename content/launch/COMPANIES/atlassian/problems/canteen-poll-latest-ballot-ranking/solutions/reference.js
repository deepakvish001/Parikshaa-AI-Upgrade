const lines = require("fs").readFileSync(0, "utf8").split("\n");

// ballots[t] is the list of dishes of ballot t (0-based). Return the dishes, best first.
function rankDishes(n, m, voters, ballots) {
  const current = new Map();
  const count = Array.from({ length: m + 1 }, () => [0, 0, 0]);
  const when = new Array(m + 1).fill(0);
  for (let t = 0; t < n; t++) {
    const old = current.get(voters[t]) || [];
    const fresh = ballots[t];
    const before = new Map();
    for (const d of old.concat(fresh)) before.set(d, count[d].join());
    old.forEach((d, p) => count[d][p]--);
    fresh.forEach((d, p) => count[d][p]++);
    current.set(voters[t], fresh);
    for (const [d, was] of before) if (count[d].join() !== was) when[d] = t + 1;
  }
  const order = Array.from({ length: m }, (_, i) => i + 1);
  order.sort((a, b) => count[b][0] - count[a][0] || count[b][1] - count[a][1] || count[b][2] - count[a][2] || when[a] - when[b] || a - b);
  return order;
}

const [n, m] = lines[0].split(" ").map(Number);
const voters = [];
const ballots = [];
for (let t = 1; t <= n; t++) {
  const part = lines[t].trim().split(/\s+/).map(Number);
  voters.push(part[0]);
  ballots.push(part.slice(2));
}
console.log(rankDishes(n, m, voters, ballots).join(" "));
