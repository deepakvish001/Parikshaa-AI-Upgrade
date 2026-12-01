const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, then the grid row by row. Return the number
  // of cells whose row total equals their column total.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
