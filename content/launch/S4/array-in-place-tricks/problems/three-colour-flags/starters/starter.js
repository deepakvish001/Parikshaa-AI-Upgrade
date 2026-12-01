const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n colours. Return the 2 lines to print:
  // the arranged row, then the number of swaps that changed it.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
