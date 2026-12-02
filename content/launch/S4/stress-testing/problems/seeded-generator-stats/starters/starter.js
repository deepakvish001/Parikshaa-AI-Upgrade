const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, A, C, x0, lo, hi. Return the line to print:
  // the min, the max and the sum of the n values.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
