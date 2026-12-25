const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// types[i] is the type of vehicle i + 1; a plan is [l, r, k]. Return [cap, vehicles through] for each plan.
function fairCaps(n, types, plans) {
  // TODO: your code here
  return plans.map(() => [0, 0]);
}

// read the input, solve, print
