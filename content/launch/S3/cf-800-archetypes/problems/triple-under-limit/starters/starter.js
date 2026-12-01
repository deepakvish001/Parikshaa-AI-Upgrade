const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the lines to print.
function solve(data) {
  // TODO: data is just n: 1 line with the number of good triples a <= b <= c <= n
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
