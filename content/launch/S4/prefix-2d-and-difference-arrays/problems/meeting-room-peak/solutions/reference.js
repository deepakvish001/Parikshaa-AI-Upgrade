const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
let T = 0; // the last minute any booking ends
for (let j = 0; j < n; j++) T = Math.max(T, Number(data[2 + 2 * j]));
// d[t] = rooms taken at minute t minus rooms taken at minute t - 1. Index e <= T, so T + 1 boxes.
const d = new Int32Array(T + 1);
for (let j = 0; j < n; j++) {
  d[Number(data[1 + 2 * j])] += 1; // in use from minute s ...
  d[Number(data[2 + 2 * j])] -= 1; // ... up to, not including, minute e
}
let cur = 0, best = 0, at = 0;
for (let t = 0; t < T; t++) {
  cur += d[t];
  if (cur > best) { // strictly larger: on a tie the earlier minute stays
    best = cur;
    at = t;
  }
}
process.stdout.write(best + " " + at + "\n");
