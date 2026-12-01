const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the value of the expression s modulo 10^9 + 7, in 0..10^9 + 6.
// Use two stacks: one for numbers, one for '(' and operators. Unary minus is its own operator.
// The product of two values can pass 2^53: multiply with BigInt.
function evaluate(s) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
