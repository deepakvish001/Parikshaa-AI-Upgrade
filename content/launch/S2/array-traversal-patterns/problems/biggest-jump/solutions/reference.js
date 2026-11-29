const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Look at every pair of neighbours. The jump is the size of the change, so a drop counts too.
// A jump stays below 2^53, so a normal Number is exact.
function biggestJump(a) {
  let best = 0;
  for (let i = 1; i < a.length; i++) {
    let d = a[i] - a[i - 1];
    if (d < 0) d = -d;
    if (d > best) {
      best = d;
    }
  }
  return best;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(String(biggestJump(a)) + "\n");
