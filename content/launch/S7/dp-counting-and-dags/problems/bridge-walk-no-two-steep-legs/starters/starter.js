const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// leg i goes a[i] to b[i]; no two steep legs in a row. Return [shortest length, routes mod 1000000007] or [-1, 0].
function shortestWalk(n, a, b, len, steep) {
  // TODO: your code here
  return [-1, 0];
}

// read the input, solve, print
