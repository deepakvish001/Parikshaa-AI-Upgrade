// JavaScript has no TreeMap. keys is a sorted array of the different weights and cnts[j] the
// number of boxes that weigh keys[j]. 2 binary searches give the first key >= l and the first
// key > r, and the counts between them are added up (at most 1000 of them).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const keys = [];
const cnts = [];
// Position of the first key > x (strict = true) or >= x (strict = false).
function bound(x, strict) {
  let lo = 0;
  let hi = keys.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (keys[mid] < x || (strict && keys[mid] === x)) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
const out = [];
let pos = 1;
for (let k = 0; k < q; k++) {
  if (data[pos] === "add") {
    const x = Number(data[pos + 1]);
    pos += 2;
    const j = bound(x, false);
    if (j === keys.length || keys[j] !== x) {
      keys.splice(j, 0, x);
      cnts.splice(j, 0, 0);
    }
    cnts[j] += 1;
  } else {
    const l = Number(data[pos + 1]);
    const r = Number(data[pos + 2]);
    pos += 3;
    let total = 0;
    for (let j = bound(l, false), b = bound(r, true); j < b; j++) total += cnts[j];
    out.push(String(total));
  }
}
process.stdout.write(out.join("\n") + "\n");
