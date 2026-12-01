// B can be 10^18, far above Number.MAX_SAFE_INTEGER (2^53 - 1), so every value is a BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);

function powerFits(n, B) {
  let p = 1n;
  for (let k = 0n; k < n; k++) {
    if (p > B / 2n) return false;
    p *= 2n;
  }
  return true;
}

function factorialFits(n, B) {
  let f = 1n;
  for (let i = 2n; i <= n; i++) {
    if (f > B / i) return false;
    f *= i;
  }
  return true;
}

const out = [];
for (let q = 0; q < t; q++) {
  const n = BigInt(data[1 + 2 * q]);
  const B = BigInt(data[2 + 2 * q]);
  const L = BigInt(n.toString(2).length);
  const fits = [n <= B, n * L <= B, n <= B / n, n * n <= B / n, powerFits(n, B), factorialFits(n, B)];
  out.push(fits.map((x) => (x ? "YES" : "NO")).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
