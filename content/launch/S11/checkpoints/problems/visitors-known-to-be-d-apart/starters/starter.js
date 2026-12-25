const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each note is [u, v, w]: time[u] - time[v] = w. Return the number of D-pairs after each note.
function knownPairs(n, d, notes) {
  // TODO: your code here
  return notes.map(() => 0);
}

// read the input, solve, print
