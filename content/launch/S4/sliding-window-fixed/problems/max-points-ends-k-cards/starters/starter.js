const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, k, then p[1..n]. Return the line to print:
  // the best total of k cards taken from the two ends.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
