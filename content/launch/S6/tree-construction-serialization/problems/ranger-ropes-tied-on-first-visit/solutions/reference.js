const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the ropes tied when platform 1, 2, ..., n is first reached.
function ropesSeen(n, left, right) {
  const way = right.slice();
  const seen = new Array(n).fill(0);
  let at = 1;
  let ropes = 0;
  while (at) {
    if (!left[at]) {
      seen[at - 1] = ropes;
      at = way[at];
      continue;
    }
    let q = left[at];
    while (way[q] && way[q] !== at) q = way[q];
    if (!way[q]) {
      seen[at - 1] = ropes;
      way[q] = at;
      ropes++;
      at = left[at];
    } else {
      way[q] = 0;
      ropes--;
      at = way[at];
    }
  }
  return seen;
}

const n = data[0];
const left = [0];
const right = [0];
for (let p = 1; p <= n; p++) {
  left.push(data[2 * p - 1]);
  right.push(data[2 * p]);
}
console.log(ropesSeen(n, left, right).join(" "));
