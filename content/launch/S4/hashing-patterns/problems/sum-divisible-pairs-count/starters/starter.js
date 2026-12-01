const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, k, then s[1..n]. Return the number of
  // pairs i < j whose sum s[i] + s[j] is a multiple of k.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
