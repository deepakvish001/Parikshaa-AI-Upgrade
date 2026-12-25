const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of stretches with smallest lo and largest hi.
function countStretches(a, lo, hi) {
  let bad = -1;
  let atLo = -1;
  let atHi = -1;
  let total = 0;
  for (let i = 0; i < a.length; i++) {
    if (a[i] < lo || a[i] > hi) bad = i;
    if (a[i] === lo) atLo = i;
    if (a[i] === hi) atHi = i;
    total += Math.max(0, Math.min(atLo, atHi) - bad);
  }
  return total;
}

const n = data[0];
console.log(String(countStretches(data.slice(3, 3 + n), data[1], data[2])));
