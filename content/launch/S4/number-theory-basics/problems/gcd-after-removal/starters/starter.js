const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then a[1..n]. Return the text to print:
  // line 1 has, for every i, the gcd of all numbers except a[i]; line 2 has the best i
  // to remove and that gcd.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
