const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// Job i arrives at a[i], runs for d[i] and has priority p[i] (bigger is more urgent).
// Return [the run order as ids from 1, the total waiting time]. When the server is free it runs
// the waiting job with the highest priority, then the earliest arrival, then the smallest id;
// if nobody is waiting it sits idle until the next arrival.
// Suggested: sort by arrival, and a heap (in an array) of the jobs that have arrived.
function runOrder(a, d, p) {
  // TODO: your code here
  return [[], 0];
}

// read the input, solve, print
