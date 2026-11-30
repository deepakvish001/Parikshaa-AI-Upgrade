const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, k, then the n * m plot values row by row.
  // Return the line to print: the largest total of a k x k square, then its top-left row and column.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
