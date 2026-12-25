const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastRotation(d) {
  const m = d.length;
  let i = 0, j = 1, same = 0;
  while (i < m && j < m && same < m) {
    const a = d[(i + same) % m], b = d[(j + same) % m];
    if (a === b) { same++; continue; }
    if (a > b) i += same + 1; else j += same + 1;
    if (i === j) j++;
    same = 0;
  }
  const start = Math.min(i, j);
  return d.slice(start).concat(d.slice(0, start));
}
// Return the number of matching pairs of discs.
function matchingPairs(k, discs) {
  const seen = new Map();
  let total = 0;
  for (const disc of discs) {
    const m = disc.length;
    const diff = disc.map((x, t) => (disc[(t + 1) % m] - x + k) % k);
    const turned = diff.map((_, t) => (k - diff[m - 1 - t]) % k);
    const a = leastRotation(diff), b = leastRotation(turned);
    let t = 0;
    while (t < m && a[t] === b[t]) t++;
    const name = (t === m || a[t] < b[t] ? a : b).join(",");
    const group = seen.get(name) || 0;
    total += group;
    seen.set(name, group + 1);
  }
  return total;
}

const discs = [];
let at = 2;
for (let i = 0; i < data[0]; i++) {
  discs.push(data.slice(at + 1, at + 1 + data[at]));
  at += 1 + data[at];
}
console.log(String(matchingPairs(data[1], discs)));
