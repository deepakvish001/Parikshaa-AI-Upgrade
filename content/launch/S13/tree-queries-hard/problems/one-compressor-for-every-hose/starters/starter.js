const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the cave from which cave i was dug, a[i] the need of its drill, b[i] the loss for each tunnel.
// Return the answers for the caves 1..n. All numbers stay below 2^53.
function pressureNeeded(n, p, a, b) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
