const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, T, then the n sorted weights. Return the line to
  // print: the smallest difference and the 2 weights of that pair.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
