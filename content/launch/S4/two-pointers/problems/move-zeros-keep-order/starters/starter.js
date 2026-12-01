const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then a[1..n]. Return the text to print:
  // the row after the boxes slide left, then the number of lifted boxes.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
