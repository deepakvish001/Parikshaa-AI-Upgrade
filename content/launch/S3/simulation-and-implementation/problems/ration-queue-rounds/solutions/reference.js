// Sort people by (round = ceil(a / k), first position). Every value stays below 2^53.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const k = data[1];
const people = [];
for (let i = 0; i < n; i++) {
  const v = Math.floor((data[2 + i] + k - 1) / k);
  people.push([v, i + 1]);
}
people.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
process.stdout.write(people.map((p) => p[1]).join(" ") + "\n");
