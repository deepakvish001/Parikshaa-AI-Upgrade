const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n votes. Return the line to print:
  // the candidate with more than half of the votes, or -1.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
