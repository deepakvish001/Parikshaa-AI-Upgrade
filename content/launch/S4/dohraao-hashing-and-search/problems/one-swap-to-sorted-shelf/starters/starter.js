const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then p[1..n]. Return the line to print:
  // the 2 places to swap, "0 0" if the shelf is already in order, or "-1".
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
