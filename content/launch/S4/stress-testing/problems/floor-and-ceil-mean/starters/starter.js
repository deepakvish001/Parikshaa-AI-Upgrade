const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n values. Return the line to print:
  // the floor and the ceiling of the mean.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
