const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
let count = 1;   // the first checkpoint is always chosen
let last = 0;    // direction of the last chosen step: 1 up, -1 down, 0 none yet
for (let i = 1; i < n; i++) {
  const a = data[i], b = data[i + 1];
  if (b === a) continue;   // a flat step is neither up nor down
  const s = b > a ? 1 : -1;
  if (s !== last) {
    count++;
    last = s;
  }
}
process.stdout.write(count + "\n");
