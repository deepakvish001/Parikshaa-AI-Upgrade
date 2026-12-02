const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, k, then the n daily profits.
  // Return the best average of a stretch of at least k days, rounded down.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
