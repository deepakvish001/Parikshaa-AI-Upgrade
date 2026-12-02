const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then n for each question. Return the text to
  // print: the number of n-letter passwords with at least 1 vowel, mod 1000000007, 1 per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
