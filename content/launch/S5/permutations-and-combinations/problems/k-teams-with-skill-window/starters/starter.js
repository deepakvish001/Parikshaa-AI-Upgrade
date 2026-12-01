const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// a is sorted (weakest first) and pre[i] = a[0] + ... + a[i - 1].
// Count the ways to pick `need` more players from a[start..] so that
// total + their skills lands in [low, high].
function countTeams(a, pre, start, need, total, low, high) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
