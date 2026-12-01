const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, k, then c[1..n], then t[1..n]. Return the line to
  // print: the largest number of happy customers.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
