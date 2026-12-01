const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, then the n * m values row by row.
  // Return the line to print: how many values are negative.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
