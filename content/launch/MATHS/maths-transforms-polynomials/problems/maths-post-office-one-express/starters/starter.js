const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c[k] and e[k] are the ways for a bundle of k letters; place 0 is 0. Return the counts for 1..n.
function expressPost(n, c, e) {
  // TODO: your code here
  return new Array(n).fill(0);
}

// read the input, solve, print
