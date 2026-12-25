const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The largest total of one pallet.
function mostBricks(n, s) {
  let top = 0;
  for (const x of s) top = Math.max(top, x);
  const count = new Array(top + 1).fill(0), best = new Array(top + 1).fill(0);
  for (const x of s) count[x]++;
  let answer = 0;
  for (let v = 1; v <= top; v++) {
    if (!count[v]) continue;
    best[v] += v * count[v];
    answer = Math.max(answer, best[v]);
    for (let m = 2 * v; m <= top; m += v) best[m] = Math.max(best[m], best[v]);
  }
  return answer;
}

console.log(mostBricks(data[0], data.slice(1)));
