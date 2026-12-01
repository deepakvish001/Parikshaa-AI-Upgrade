const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The four moves in dictionary order of their letters: D < L < R < U.
const MOVES = [[1, 0, "D"], [0, -1, "L"], [0, 1, "R"], [-1, 0, "U"]];

// Golu stands on (r, c); path holds the letters of the moves so far and every cell on the
// way is marked visited. Add every way to reach the corner (n - 1, n - 1) to out.
function findPaths(r, c, path, out) {
  // TODO: your code here
}

// read the input, solve, print
