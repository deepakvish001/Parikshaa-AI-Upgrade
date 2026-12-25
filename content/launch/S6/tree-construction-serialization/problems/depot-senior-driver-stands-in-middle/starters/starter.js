const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return for every place the place of the boss (places start at 1).
function bossSeats(years) {
  // TODO: your code here
  return new Array(years.length).fill(0);
}

// read the input, solve, print
