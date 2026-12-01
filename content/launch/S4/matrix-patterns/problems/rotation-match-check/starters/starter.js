const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, the n rows of A, then the n rows of B.
  // Return the line to print: the smallest clockwise turn (0, 90, 180 or 270) or -1.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
