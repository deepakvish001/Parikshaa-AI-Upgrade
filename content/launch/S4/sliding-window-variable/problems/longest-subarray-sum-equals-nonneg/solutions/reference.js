const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], S = data[1];
// Every total stays below 2^53, so a plain Number holds it exactly.
let best = -1, l = 0, s = 0;
for (let r = 0; r < n; r++) {
  s += data[2 + r];
  while (s > S) {   // drop days from the left only while the total is over S
    s -= data[2 + l];
    l++;
  }
  if (s === S && l <= r && r - l + 1 > best) best = r - l + 1;
}
process.stdout.write(best + "\n");
