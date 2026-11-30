const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function factorial(d) {
  let result = 1;
  for (let k = 2; k <= d; k++) result *= k;
  return result;
}

function digitFactorialSum(n) {
  let total = 0;
  while (n > 0) {
    total += factorial(n % 10);
    n = Math.floor(n / 10);
  }
  return total;
}

function isStrong(n) {
  return digitFactorialSum(n) === n;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  out.push(isStrong(Number(data[k])) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
