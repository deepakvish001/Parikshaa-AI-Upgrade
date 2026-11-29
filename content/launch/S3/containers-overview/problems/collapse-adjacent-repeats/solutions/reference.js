// Each run is [value, count]; only the last run can grow.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const runs = [];
for (let i = 1; i <= n; i++) {
  const v = data[i];
  if (runs.length && runs[runs.length - 1][0] === v) runs[runs.length - 1][1]++;
  else runs.push([v, 1]);
}
process.stdout.write(runs.map((r) => r[0]).join(" ") + "\n" + runs.map((r) => r[1]).join(" ") + "\n");
