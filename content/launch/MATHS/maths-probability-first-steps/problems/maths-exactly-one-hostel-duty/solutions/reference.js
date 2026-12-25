const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function gcdOf(x, y) {
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

// Return [p, q]: the probability of exactly one duty.
function oneDuty(L, R, a, b) {
  const bothStep = (a / gcdOf(a, b)) * b;
  const upto = (m) => Math.floor(m / a) + Math.floor(m / b) - 2 * Math.floor(m / bothStep);
  const good = upto(R) - upto(L - 1);
  const total = R - L + 1;
  const g = gcdOf(good, total);
  return [good / g, total / g];
}

console.log(oneDuty(data[0], data[1], data[2], data[3]).join(" "));
