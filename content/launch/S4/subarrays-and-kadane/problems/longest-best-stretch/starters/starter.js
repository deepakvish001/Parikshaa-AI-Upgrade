const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then p[1..n]. Return the line to print:
  // "total days", the best total and the longest length with it.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
