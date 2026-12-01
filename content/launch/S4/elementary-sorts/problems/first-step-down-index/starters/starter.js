const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then a[1..n]. Return the first 1-based i
  // with a[i] > a[i + 1], or 0 if there is none.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
