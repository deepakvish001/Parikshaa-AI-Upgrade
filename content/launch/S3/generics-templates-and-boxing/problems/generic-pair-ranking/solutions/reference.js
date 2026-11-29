// Scores are at most 10^9 in size, far below 2^53, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const pairs = [];
for (let i = 0; i < n; i++) pairs.push([data[1 + 2 * i], Number(data[2 + 2 * i])]);
pairs.sort((x, y) => {
  if (x[1] !== y[1]) return x[1] > y[1] ? -1 : 1; // higher score first
  return x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0;  // then name, A to Z
});
process.stdout.write(pairs.map((p) => p[0] + " " + p[1]).join("\n") + "\n");
