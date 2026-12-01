const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, k, then a[1..n]. Return the line to print:
  // how many windows of k stalls have k different numbers.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
