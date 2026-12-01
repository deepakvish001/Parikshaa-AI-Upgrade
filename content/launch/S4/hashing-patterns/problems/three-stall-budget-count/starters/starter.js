const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], T = data[1];
const a = data.slice(2, 2 + n);

function solve(n, T, a) {
  // TODO: return the number of triples i < j < k with a[i] + a[j] + a[k] === T.
  return 0;
}

process.stdout.write(String(solve(n, T, a)) + "\n");
