const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then a[1..n]. Return the largest j - i over
  // days i <= j with a[i] <= a[j].
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
