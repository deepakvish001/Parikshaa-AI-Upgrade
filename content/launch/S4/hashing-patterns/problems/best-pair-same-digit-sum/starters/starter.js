const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);

function solve(a) {
  // TODO: return the largest a[i] + a[j] (i != j) among pairs with equal digit sums,
  // or -1 if there is no such pair.
  return 0;
}

process.stdout.write(String(solve(a)) + "\n");
