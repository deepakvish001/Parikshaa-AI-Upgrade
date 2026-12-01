const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return [length, start] of the longest balanced stretch of s. start counts from 1;
// on a tie return the leftmost stretch; if there is no balanced stretch return [0, 0].
// Use one pass and a stack of indices.
function longestBalanced(s) {
  // TODO: your code here
  return [0, 0];
}

// read the input, solve, print
