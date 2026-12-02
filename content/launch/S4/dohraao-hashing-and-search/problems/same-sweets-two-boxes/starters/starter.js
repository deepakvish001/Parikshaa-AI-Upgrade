const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, box A, then box B. Return the line to print:
  // "YES", or "NO " and the smallest code whose counts differ.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
