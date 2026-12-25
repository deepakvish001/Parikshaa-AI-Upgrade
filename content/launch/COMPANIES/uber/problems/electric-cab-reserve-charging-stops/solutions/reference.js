const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [charging stops, rides done, charge left].
function runShift(B, R, d) {
  let charge = B, stops = 0, done = 0;
  for (const x of d) {
    if (x > B - R) continue;
    if (charge - x < R) {
      stops++;
      charge = B;
    }
    charge -= x;
    done++;
  }
  return [stops, done, charge];
}

const [n, B, R] = data;
console.log(runShift(B, R, data.slice(3)).join(" "));
