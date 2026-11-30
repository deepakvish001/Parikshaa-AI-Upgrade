const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, q, the n pays, then q rounds "l r x". Return the line
  // to print: the highest final pay and its smallest worker number.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
