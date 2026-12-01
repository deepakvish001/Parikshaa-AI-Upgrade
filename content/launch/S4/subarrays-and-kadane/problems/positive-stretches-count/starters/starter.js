const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then r[1..n]. Return the line to print:
  // the number of stretches of days in a row whose total is strictly positive.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
