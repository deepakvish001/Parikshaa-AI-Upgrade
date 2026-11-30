const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then v[1..n]. Return the line to print:
  // "pick block", the best totals of any pick and of a block in a row.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
