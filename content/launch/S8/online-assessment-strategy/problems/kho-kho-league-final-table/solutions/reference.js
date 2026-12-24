const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return an array of [name, points, difference] in table order.
function finalTable(home, hs, away, as) {
  const team = new Map();
  const add = (name, mine, other) => {
    if (!team.has(name)) team.set(name, [name, 0, 0]);
    const row = team.get(name);
    row[1] += mine > other ? 3 : mine === other ? 1 : 0;
    row[2] += mine - other;
  };
  for (let i = 0; i < home.length; i++) {
    add(home[i], hs[i], as[i]);
    add(away[i], as[i], hs[i]);
  }
  return [...team.values()].sort((a, b) => b[1] - a[1] || b[2] - a[2] || (a[0] < b[0] ? -1 : 1));
}

const n = Number(data[0]);
const home = [], hs = [], away = [], as = [];
for (let i = 0; i < n; i++) {
  home.push(data[4 * i + 1]);
  hs.push(Number(data[4 * i + 2]));
  away.push(data[4 * i + 3]);
  as.push(Number(data[4 * i + 4]));
}
console.log(finalTable(home, hs, away, as).map((r) => r.join(" ")).join("\n"));
