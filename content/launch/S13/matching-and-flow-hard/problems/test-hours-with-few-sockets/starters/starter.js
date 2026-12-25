const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tests: array of [chemist, machine], numbered from 1. Return [hours, array of hours].
function planTests(a, b, k, tests) {
  // TODO: your code here
  return [0, tests.map(() => 0)];
}

// read the input, solve, print
