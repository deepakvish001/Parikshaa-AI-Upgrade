const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then x_1..x_q. Return the text to print:
  // 1 line per x with 2 numbers, how many divisors x has and their sum.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
