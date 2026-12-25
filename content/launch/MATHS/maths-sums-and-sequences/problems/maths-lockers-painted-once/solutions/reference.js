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
  const c = (a / gcdOf(a, b)) * b;
  const range = (m) => sumOfMultiples(m, high) - sumOfMultiples(m, low - 1n);
  return range(a) + range(b) - 2n * range(c);
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  const [low, high, a, b] = data.slice(1 + 4 * i, 5 + 4 * i).map(BigInt);
  out.push(oneCoatSum(low, high, a, b));
}
console.log(out.join("\n"));
