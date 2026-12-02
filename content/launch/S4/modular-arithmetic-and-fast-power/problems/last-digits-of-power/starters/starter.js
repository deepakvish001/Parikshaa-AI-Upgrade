const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then a b k for each question. Return the text to
  // print: the last k digits of a^b for each question, exactly k digits, 1 per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
