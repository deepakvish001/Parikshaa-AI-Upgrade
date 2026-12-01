const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, sheet A, sheet B. Return the line to print:
  // the number of confirmed laps, then their roll numbers in increasing order.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
