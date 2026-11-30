const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]);
// d has n + 2 boxes: stops 1..n, plus d[n + 1] for a group that rides to the last stop.
const d = new Array(n + 2).fill(0);
let pos = 2;
for (let j = 0; j < m; j++) {
  const l = Number(data[pos]), r = Number(data[pos + 1]), x = Number(data[pos + 2]);
  pos += 3;
  d[l] += x; // x people get on at stop l
  d[r + 1] -= x; // and are gone from stop r + 1 on
}
// The load at stop i is d[1] + ... + d[i]: a running total, one pass.
const load = new Array(n);
let run = 0;
for (let i = 1; i <= n; i++) {
  run += d[i];
  load[i - 1] = run;
}
process.stdout.write(load.join(" ") + "\n");
