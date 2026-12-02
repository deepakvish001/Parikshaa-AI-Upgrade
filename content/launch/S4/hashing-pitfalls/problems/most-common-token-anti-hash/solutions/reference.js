const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// Tags go up to 10^18, past 2^53, so a Number would merge different tags.
// Keep each tag as its string: inputs have no leading zeros, so equal strings mean equal tags.
function smaller(x, y) {
  return x.length !== y.length ? x.length < y.length : x < y;
}
const cnt = new Map();
let best = "", bestC = 0;
for (let i = 1; i <= n; i++) {
  const x = data[i];
  const c = (cnt.get(x) || 0) + 1;
  cnt.set(x, c);
  if (c > bestC || (c === bestC && smaller(x, best))) {
    best = x;
    bestC = c;
  }
}
process.stdout.write(best + " " + bestC + "\n");
