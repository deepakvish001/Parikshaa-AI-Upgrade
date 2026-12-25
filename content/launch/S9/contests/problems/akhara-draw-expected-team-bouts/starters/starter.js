const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// q pairs of ranks l[i]..r[i] in a draw of 2^n wrestlers. Return the q answers modulo 998244353.
function expectedBouts(n, q, l, r) {
  // TODO: your code here
  return new Array(q).fill(0);
}

// read the input, solve, print
