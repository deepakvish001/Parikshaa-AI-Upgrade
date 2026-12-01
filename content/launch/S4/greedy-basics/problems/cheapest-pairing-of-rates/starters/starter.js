const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then a[1..n], then b[1..n]. Return the
  // smallest total of a * b. The total can pass 2^53, so add it up as a BigInt.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
