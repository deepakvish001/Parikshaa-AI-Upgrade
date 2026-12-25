const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// l and r are BigInt arrays, s holds BigInt shifts. Return the q XOR codes as BigInt.
function luckyCode(q, l, r, s) {
  // TODO: your code here
  return new Array(q).fill(0n);
}

// read the input, solve, print
