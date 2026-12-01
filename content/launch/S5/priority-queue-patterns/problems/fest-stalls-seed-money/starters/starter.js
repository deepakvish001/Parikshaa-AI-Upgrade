const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Anaya starts with w rupees. Stall i can be started only if she has at least c[i] rupees in
// hand (the money is shown, not spent), and running it adds p[i] rupees. She runs at most k
// stalls, one after another, each at most once. Return the most money she can end with.
// Suggested: sort by c, and a max-heap (in an array) of the profits of the stalls she can start.
function bestMoney(c, p, k, w) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
