const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n * n codes row by row.
  // Return the number of pairs (row, column) that read the same.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
