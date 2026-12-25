const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// grains: [protein, price]. days: [L, R, s]. Return [p, d] for each day, or null when no mix fits.
function cheapestMix(grains, days) {
  // TODO: your code here
  return days.map(() => null);
}

// read the input, solve, print
