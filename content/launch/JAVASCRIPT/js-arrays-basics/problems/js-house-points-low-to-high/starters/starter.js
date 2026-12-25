const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Write lowToHigh here.
function lowToHigh(points) {
  return [];
}

const points = data.slice(1, 1 + data[0]);
const sorted = lowToHigh(points);
console.log(sorted.join(" ") + "\n" + points.join(" "));
