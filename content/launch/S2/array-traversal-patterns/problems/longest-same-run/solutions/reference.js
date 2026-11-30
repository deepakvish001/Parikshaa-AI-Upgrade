const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// cur is the length of the block that ends at box i. A box equal to the one before
// makes the block longer; any other box starts a new block of length 1.
// Comparing at every step means the last block is checked too, and strict > keeps the first block on a tie.
function longestSameRun(a) {
  let bestLen = 1;
  let bestVal = a[0];
  let cur = 1;
  for (let i = 1; i < a.length; i++) {
    if (a[i] === a[i - 1]) {
      cur++;
    } else {
      cur = 1;
    }
    if (cur > bestLen) {
      bestLen = cur;
      bestVal = a[i];
    }
  }
  return { length: bestLen, value: bestVal };
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
const r = longestSameRun(a);
process.stdout.write(r.length + " " + r.value + "\n");
