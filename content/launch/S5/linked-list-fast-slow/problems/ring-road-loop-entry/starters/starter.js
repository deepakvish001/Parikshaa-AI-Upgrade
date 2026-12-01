const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// nxt[i] is the stop after stop i (0 = the route ends). Return the first stop on the loop, or -1.
function loopEntry(nxt, s) {
  // TODO: your code here
  return -1;
}

// Return the stop on the loop whose arrow points back to entry.
function loopCloser(nxt, entry) {
  // TODO: your code here
  return -1;
}

// read the input, solve, print
