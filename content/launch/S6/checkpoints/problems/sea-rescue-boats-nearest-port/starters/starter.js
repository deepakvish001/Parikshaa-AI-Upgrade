const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// routes is a list of [u, v]. Return the count of each base and then the unreachable count.
function portsServed(n, routes, bases) {
  // TODO: your code here
  return new Array(bases.length + 1).fill(0);
}

// read the input, solve, print
