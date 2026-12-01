const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, k, then the string s. Return the line to
  // print: the length of the longest block of one colour you can make with at most k repaints.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
