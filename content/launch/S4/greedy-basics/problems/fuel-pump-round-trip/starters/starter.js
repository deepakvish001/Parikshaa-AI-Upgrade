const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, g[1..n], c[1..n]. Return the line to print:
  // the smallest start station, or -1.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
