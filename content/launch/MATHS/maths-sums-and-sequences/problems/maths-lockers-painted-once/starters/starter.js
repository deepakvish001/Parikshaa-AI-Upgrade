const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function gcdOf(x, y) {
  while (y !== 0n) [x, y] = [y, x % y];
  return x;
}

// m + 2m + ... up to n, all BigInt
function sumOfMultiples(m, n) {
  const k = n / m;
  return (m * k * (k + 1n)) / 2n;
}

// sum of x in [low, high] that exactly one of a and b divides; BigInt in and out
function oneCoatSum(low, high, a, b) {
  // TODO: your code here
  return 0n;
}

// read the input, solve, print
