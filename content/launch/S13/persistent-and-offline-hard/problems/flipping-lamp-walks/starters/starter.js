const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tunnels[d - 1] = [u, v] of day d, miners[j] = [a, b]. Return the answers.
function lampDays(n, tunnels, miners) {
  // TODO: your code here
  return miners.map(() => 0);
}

// read the input, solve, print
