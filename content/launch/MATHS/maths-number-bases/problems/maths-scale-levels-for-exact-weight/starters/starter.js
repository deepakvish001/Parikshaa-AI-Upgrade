const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(x, y) {
  while (y) [x, y] = [y, x % y];
  return x;
}

// Smallest n with p/q = m / b^n for a whole m, or -1.
function levelsNeeded(p, q, b) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
