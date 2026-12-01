// Scores are at most 10^9 in size, so plain numbers are exact. -Infinity means "no score yet".
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
let best = -Infinity;
let second = -Infinity;
let c1 = 0;
let c2 = 0;
for (let k = 1; k <= n; k++) {
  const x = data[k];
  if (x > best) {
    second = best;
    c2 = c1;
    best = x;
    c1 = 1;
  } else if (x === best) {
    c1++;
  } else if (x > second) {
    second = x;
    c2 = 1;
  } else if (x === second) {
    c2++;
  }
}
process.stdout.write((second === -Infinity ? "NONE" : second + " " + c2) + "\n");
