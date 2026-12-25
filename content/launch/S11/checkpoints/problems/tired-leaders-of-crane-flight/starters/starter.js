const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// s[i] is the strength of crane i + 1, t[j] a minute. Return the q leaders, -1 after the flight.
function leaders(n, q, s, t) {
  // TODO: your code here
  return new Array(q).fill(-1);
}

// read the input, solve, print
