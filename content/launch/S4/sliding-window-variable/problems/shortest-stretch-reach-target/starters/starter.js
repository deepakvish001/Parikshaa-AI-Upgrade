const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, S, then a[1..n]. Return the length of the
  // shortest block of days in a row whose total is at least S, or 0 if there is none.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
