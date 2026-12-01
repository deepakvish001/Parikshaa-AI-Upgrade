const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, k, then d[1..n]. Return the line to print:
  // the total of every window of k days, separated by spaces.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
