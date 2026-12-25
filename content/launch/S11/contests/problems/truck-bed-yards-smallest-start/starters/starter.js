const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const NOTHING = [0, -Infinity, Infinity];

// first f, then g; each is [a, lo, hi]
function join(f, g) {
  // TODO: your code here
  return NOTHING;
}

// a and h are indexed 1..n, roads holds [u, v], ops holds [kind, p, r, s]. Return the answers of kind 2.
function answerTrips(n, a, h, roads, ops) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
