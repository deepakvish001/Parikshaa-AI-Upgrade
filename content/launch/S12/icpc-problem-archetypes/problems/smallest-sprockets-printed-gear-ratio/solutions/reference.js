const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// The printed value is x / 10^d (x is a BigInt). Return [p, q] as BigInts.
function smallestGear(x, d) {
  const den = 2n * 10n ** BigInt(d);
  let [a, b, c, e] = [2n * x - 1n, den, 2n * x + 1n, den];
  let lowClosed = true;
  const wholes = [];
  let first;
  while (true) {
    first = lowClosed ? (a + b - 1n) / b : a / b + 1n;
    // an upper end with denominator 0 means "no upper end"
    if (e === 0n || (lowClosed ? first * e < c : first * e <= c)) break;
    const whole = first - 1n;
    wholes.push(whole);
    [a, b, c, e] = [e, c - whole * e, b, a - whole * b];
    lowClosed = !lowClosed;
  }
  let [p, q] = [first, 1n];
  for (let i = wholes.length - 1; i >= 0; i--) [p, q] = [wholes[i] * p + q, p];
  return [p, q];
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  const [p, q] = smallestGear(BigInt(data[1 + 2 * i]), Number(data[2 + 2 * i]));
  out.push(`${p} ${q}`);
}
console.log(out.join("\n"));
