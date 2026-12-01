const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, k, then a[1..n]. Return the line to print:
  // the pile after the first k steps of insertion sort.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
