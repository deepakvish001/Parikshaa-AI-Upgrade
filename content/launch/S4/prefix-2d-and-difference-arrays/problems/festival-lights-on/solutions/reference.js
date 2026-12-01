const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]);
// d counts flips: d[l] += 1, d[r + 1] -= 1. n + 2 boxes, because r + 1 can be n + 1.
const d = new Int32Array(n + 2);
let pos = 2;
for (let j = 0; j < m; j++) {
  const l = Number(data[pos]), r = Number(data[pos + 1]);
  pos += 2;
  d[l] += 1;
  d[r + 1] -= 1;
}
// run = how many switches cover bulb i. An odd count leaves the bulb on.
let on = 0, run = 0;
for (let i = 1; i <= n; i++) {
  run += d[i];
  on += run % 2;
}
process.stdout.write(on + "\n");
