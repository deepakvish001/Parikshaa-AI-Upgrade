const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, k, then p[1..n]. Return the text to print:
  // the smallest largest block, then a line with the first chapter of each of the k readers.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
