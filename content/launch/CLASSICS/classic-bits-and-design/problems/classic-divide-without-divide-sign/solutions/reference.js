const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return a / b cut toward zero, with no * / or % .
function fullShares(a, b) {
  let left = Math.abs(a);
  const part = Math.abs(b);
  let q = 0;
  for (let s = 31; s >= 0; s--) {
    if ((left >>> s) >= part) {
      left -= (part << s) >>> 0;
      q = (q | (1 << s)) >>> 0;
    }
  }
  if ((a < 0) !== (b < 0)) q = 0 - q;
  return Math.min(q, 2147483647) | 0;
}

const out = [];
for (let k = 0; k < data[0]; k++) out.push(fullShares(data[2 * k + 1], data[2 * k + 2]));
console.log(out.join("\n"));
