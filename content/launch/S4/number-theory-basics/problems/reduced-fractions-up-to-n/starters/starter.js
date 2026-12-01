const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then the q values n. Return the text to print:
  // for each n, the number of reduced fractions a/b with 1 <= a < b <= n.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
