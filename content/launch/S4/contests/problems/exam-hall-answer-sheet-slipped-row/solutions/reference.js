const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function marks(right, mark) {
  if (mark === ".") return 0;
  return right === mark ? 3 : -1;
}

// key[i] is the right option, sheet[i] is row i. Return the best total.
function bestScore(n, key, sheet) {
  let above = 0;
  for (let i = 0; i < n; i++) above += marks(key[i], sheet[i]);
  let best = above;
  let below = 0;
  for (let p = n - 1; p >= 0; p--) {
    above -= marks(key[p], sheet[p]);
    if (p + 1 < n) below += marks(key[p], sheet[p + 1]);
    best = Math.max(best, above + below);
  }
  return best;
}

console.log(bestScore(Number(data[0]), data[1], data[2]));
