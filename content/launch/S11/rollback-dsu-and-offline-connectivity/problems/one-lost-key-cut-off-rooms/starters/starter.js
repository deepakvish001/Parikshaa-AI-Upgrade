const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// doors[i] = [u, v, c]; stairs holds the rooms with a stairway. Return k numbers.
function strandedRooms(n, k, doors, stairs) {
  // TODO: your code here
  return new Array(k).fill(0);
}

// read the input, solve, print
