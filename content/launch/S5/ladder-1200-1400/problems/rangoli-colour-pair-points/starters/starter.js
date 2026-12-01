const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Remove every pair "ab" you can, scanning once from left to right.
// Return [the dots that are left, the number of pairs removed].
function removePairs(s, a, b) {
  // TODO: your code here
  return [Array.from(s), 0];
}

// s: the strip of dots (R, G, Y, B). An RG pair earns x points, a GR pair earns y points.
// Return the largest total of points.
function bestPoints(s, x, y) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
