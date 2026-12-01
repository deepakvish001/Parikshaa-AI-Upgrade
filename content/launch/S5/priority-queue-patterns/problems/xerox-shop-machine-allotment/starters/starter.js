const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Job j (0-based) arrives at minute arrive[j] and needs dur[j] minutes on one of the machines 1..m.
// Serve jobs by arrival minute (ties: smaller job number); a job takes the free machine with the
// smallest number, or else waits for the machine that frees first (ties: smaller number).
// Return [total waiting minutes, minute the last job ends, machine with the most jobs, smallest on ties].
// JavaScript has no priority queue: write a small min-heap.
function runShop(m, arrive, dur) {
  // TODO: your code here
  return [0, 0, 0];
}

// read the input, solve, print
