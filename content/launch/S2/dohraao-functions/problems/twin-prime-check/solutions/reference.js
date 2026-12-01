const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function isPrime(n) {
  if (n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function isTwinStart(n) {
  return isPrime(n) && isPrime(n + 2);
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  out.push(isTwinStart(Number(data[k])) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
