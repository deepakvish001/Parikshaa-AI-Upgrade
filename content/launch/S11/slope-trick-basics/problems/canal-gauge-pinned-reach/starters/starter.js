const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);


function pinnedCosts(h, plans) {
  // TODO: your code here
  return new Array(plans.length).fill(0);
}

// read the input, solve, print
