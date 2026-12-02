const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then the q numbers. Return the text to print:
  // for each number, its number of divisors and its prime factors.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
