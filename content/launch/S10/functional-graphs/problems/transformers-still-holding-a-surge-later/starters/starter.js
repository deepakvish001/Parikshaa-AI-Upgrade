const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// to[i] for i = 1..n. Return the answer for every k in ks.
// Note: a very large k loses its last digits as a number, but it stays far above n.
function liveTransformers(n, to, ks) {
  // TODO: your code here
  return ks.map(() => 0);
}

// read the input, solve, print
