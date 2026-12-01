const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Player i has runs[i] runs and fitness fit[i]. Pick between 1 and k players.
// The strength of a squad is (sum of its runs) * (smallest fitness in it). Return the largest strength.
// The answer can reach 10^17, more than 2^53: use BigInt for the product.
// JavaScript has no priority queue: write a small min-heap.
function strongestSquad(runs, fit, k) {
  // TODO: your code here
  return 0n;
}

// read the input, solve, print
