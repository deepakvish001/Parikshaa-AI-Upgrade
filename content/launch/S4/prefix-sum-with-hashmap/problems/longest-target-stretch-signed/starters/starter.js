const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, k, then a[1..n]. Return the length of the
  // longest run of days whose changes add up to exactly k (0 if none).
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
