const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n sorted changes. Return the line to
  // print: the squares in non-decreasing order. A square can be 10^18, more than 2^53.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
