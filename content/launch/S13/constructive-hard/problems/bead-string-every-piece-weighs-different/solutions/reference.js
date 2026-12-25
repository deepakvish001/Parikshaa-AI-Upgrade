const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function isPrime(p) {
  for (let d = 2; d * d <= p; d++) if (p % d === 0) return false;
  return true;
}

// Return an array of the n weights in order.
function stringBeads(n, b) {
  let p = Math.max(3, n + 1);
  while (!isPrime(p)) p++;
  const beads = [];
  let before = 0;
  for (let k = 1; k <= n; k++) {
    const square = (k * k) % p;
    beads.push(b + p - 1 + square - before);
    before = square;
  }
  return beads;
}

console.log(stringBeads(data[0], data[1]).join(" "));
