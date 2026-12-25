const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function commonDivisor(x, y) {
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

function bothStickers(n, a, b) {
  const lcm = (a / commonDivisor(a, b)) * b;
  return Math.floor(n / lcm);
}

console.log(bothStickers(data[0], data[1], data[2]));
