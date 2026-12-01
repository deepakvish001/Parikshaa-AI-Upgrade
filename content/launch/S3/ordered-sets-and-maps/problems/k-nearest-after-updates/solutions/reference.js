// JavaScript has no TreeSet. vals is the set as a sorted array; firstAtLeast(x) is the position
// of the smallest value >= x. a walks left from just below it and b walks right from it, taking
// the nearer value each step and the left (smaller) one on a tie. Values are at most 2 * 10^9 in
// size, so every distance is far below 2^53 and exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const vals = [];
function firstAtLeast(x) {
  let lo = 0;
  let hi = vals.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (vals[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
const out = [];
let pos = 1;
for (let t = 0; t < q; t++) {
  const op = data[pos];
  const x = Number(data[pos + 1]);
  if (op === "insert" || op === "erase") {
    pos += 2;
    const i = firstAtLeast(x);
    const found = i < vals.length && vals[i] === x;
    if (op === "insert" && !found) vals.splice(i, 0, x);
    if (op === "erase" && found) vals.splice(i, 1);
    continue;
  }
  const k = Number(data[pos + 2]);
  pos += 3;
  if (vals.length === 0) {
    out.push("NONE");
    continue;
  }
  let a = firstAtLeast(x) - 1;
  let b = a + 1;
  const got = [];
  while (got.length < k && (a >= 0 || b < vals.length)) {
    if (b === vals.length || (a >= 0 && x - vals[a] <= vals[b] - x)) got.push(vals[a--]);
    else got.push(vals[b++]);
  }
  out.push(got.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
