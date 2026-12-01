const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, then the n * m chart numbers row by row.
  // Return the text to print: the final chart, n lines of m numbers.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
