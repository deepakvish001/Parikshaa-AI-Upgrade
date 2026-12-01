const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then a[1..n]. Return the line to print:
  // YES, or the farthest stone you can stand on.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
