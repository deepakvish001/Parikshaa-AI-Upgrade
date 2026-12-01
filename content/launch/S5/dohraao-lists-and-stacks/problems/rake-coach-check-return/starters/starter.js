const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Coaches are 1 to n, coach 1 next to the engine at the start. Every function must be O(1).

// Coach x leaves the rake for the pit line. It is in the rake now.
function detachCoach(x) {
  // TODO: your code here
}

// The coach that went to the pit line last (and is still out) comes back to its old place.
// Return its number, or 0 if no coach is out (then nothing happens).
function putBack() {
  // TODO: your code here
  return 0;
}

// Return [coach in front of x, coach behind x], with 0 for "none". x is in the rake.
function neighbours(x) {
  // TODO: your code here
  return [-1, -1];
}

// read the input, solve, print
