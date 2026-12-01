const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
let best = 0;
for (let i = 0; i < n; i++) {
  const x = data[1 + 2 * i], y = data[2 + 2 * i];   // stall i
  // TODO: find the ray of this stall and count it
}
process.stdout.write(best + "\n");
