const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function commonDivisor(x, y) {
  while (y !== 0n) [x, y] = [y, x % y];
  return x;
}

function lampsOn(n, a, b, c) {
  const ab = (a / commonDivisor(a, b)) * b;
  const ac = (a / commonDivisor(a, c)) * c;
  const abc = (ab / commonDivisor(ab, c)) * c;
  const afterTwo = n / a - n / ab;
  const third = n / c;
  const both = n / ac - n / abc;
  return afterTwo + third - 2n * both;
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  const [n, a, b, c] = data.slice(1 + 4 * i, 5 + 4 * i).map(BigInt);
  out.push(String(lampsOn(n, a, b, c)));
}
console.log(out.join("\n"));
