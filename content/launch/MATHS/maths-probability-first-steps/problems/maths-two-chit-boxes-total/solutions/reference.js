const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [p, q]: the probability that the two chits add up to s.
function totalChance(a, b, s) {
  let good = 0;
  for (let x = 1; x <= a; x++) {
    if (s - x >= 1 && s - x <= b) good++;
  }
  const total = a * b;
  let x = good, y = total;
  while (y !== 0) [x, y] = [y, x % y];
  return [good / x, total / x];
}

console.log(totalChance(data[0], data[1], data[2]).join(" "));
