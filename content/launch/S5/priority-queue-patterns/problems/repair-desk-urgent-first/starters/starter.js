const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Phone j (0-based; its number is j + 1) arrives at minute arrive[j], needs need[j] minutes of work and
// has urgency urg[j]. The technician always works on the waiting phone that comes first: higher
// urgency, then earlier arrival, then smaller number; a more urgent arrival pauses the current repair.
// Return [phone numbers in the order they are finished, total waiting minutes, number of pauses].
// JavaScript has no priority queue: write a small heap.
function runDesk(arrive, need, urg) {
  // TODO: your code here
  return [[], 0, 0];
}

// read the input, solve, print
