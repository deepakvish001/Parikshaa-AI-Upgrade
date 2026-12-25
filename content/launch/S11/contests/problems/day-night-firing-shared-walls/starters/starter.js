const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// your helper for the network

// Every table is flat, row by row: day and night have R*C numbers, right R*(C-1), down (R-1)*C, corner (R-1)*(C-1).
function cheapestPlan(R, C, day, night, right, down, corner) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
