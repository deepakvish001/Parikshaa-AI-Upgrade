const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, q, the n prices, then the q budgets. Return the text to print:
  // for each budget, the last affordable day (or 0) on its own line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
