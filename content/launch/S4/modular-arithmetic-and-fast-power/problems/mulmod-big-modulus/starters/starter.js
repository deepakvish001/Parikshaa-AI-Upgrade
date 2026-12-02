const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then a b m for each question. Return the text to
  // print: a * b mod m for each question, 1 per line. The numbers pass 2^53.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
