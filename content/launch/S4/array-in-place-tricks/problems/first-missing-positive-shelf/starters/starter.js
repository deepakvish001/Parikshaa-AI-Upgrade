const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function solve(n, a) {
  // TODO: a holds the n shelf labels. Return the smallest positive integer that is not a label.
  return 0;
}

const n = data[0];
const a = data.slice(1, 1 + n);
process.stdout.write(String(solve(n, a)) + "\n");
