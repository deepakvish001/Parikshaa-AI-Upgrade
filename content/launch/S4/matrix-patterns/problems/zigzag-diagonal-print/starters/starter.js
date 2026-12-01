const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, then the n x m token numbers row by row.
  // Return the text to print: the diagonals i + j = 0 .. n + m - 2, 1 per line,
  // the even ones up-right and the odd ones down-left.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
