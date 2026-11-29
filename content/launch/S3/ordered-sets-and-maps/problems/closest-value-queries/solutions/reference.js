// JavaScript has no TreeSet. vals is the board as a sorted array; firstAtLeast(v) is the
// position of the smallest value >= v, and the value before it is the largest value < v.
// Values are at most 2 * 10^9 in size, so every distance is far below 2^53 and exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const vals = [];
function firstAtLeast(v) {
  let lo = 0;
  let hi = vals.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (vals[mid] < v) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
const out = [];
let pos = 1;
for (let k = 0; k < q; k++) {
  const op = data[pos];
  const v = Number(data[pos + 1]);
  pos += 2;
  const i = firstAtLeast(v);
  const found = i < vals.length && vals[i] === v;
  if (op === "insert") {
    if (!found) vals.splice(i, 0, v);
  } else if (op === "erase") {
    if (found) vals.splice(i, 1);
  } else if (vals.length === 0) {
    out.push("NONE");
  } else if (i === vals.length) {
    out.push(String(vals[i - 1]));
  } else if (i === 0) {
    out.push(String(vals[0]));
  } else {
    out.push(String(v - vals[i - 1] <= vals[i] - v ? vals[i - 1] : vals[i]));
  }
}
process.stdout.write(out.join("\n") + "\n");
