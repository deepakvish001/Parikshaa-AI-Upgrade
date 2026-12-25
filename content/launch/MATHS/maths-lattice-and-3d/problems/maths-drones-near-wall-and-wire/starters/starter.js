const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// helpers, if you need them

// drones[i] = [x, y, z]; a query is [kind, d, r] (d is 0 for kind 2). Return one count per query.
function countNear(drones, normal, wire, queries) {
  // TODO: your code here
  return [];
}

// read the input, solve, print
