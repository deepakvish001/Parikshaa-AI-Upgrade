const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, the n readings, q, then q pairs l r.
  // Return the lines to print: the XOR of readings l..r and the XOR of the rest, per question.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
