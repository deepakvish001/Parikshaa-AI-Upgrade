const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then r n for each question. Return the text to
  // print: (1 + r + r^2 + ... + r^n) mod 1000000007 for each question, 1 per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
