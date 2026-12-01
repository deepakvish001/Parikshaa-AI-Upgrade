const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Return the positions of the k stalls nearest to home h, ordered by distance and, for equal
// distances, by smaller position. Find the k-th smallest (distance, position) key with quickselect,
// then sort only the k chosen keys.
function closestK(pos, h, k) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
