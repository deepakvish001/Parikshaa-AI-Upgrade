const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i], load[i], ride[i] for i = 2..n. Return the answers at places 1..n.
function finishTimes(n, up, load, ride) {
  // TODO: your code here
  return new Array(n + 1).fill(0);
}

// read the input, solve, print
