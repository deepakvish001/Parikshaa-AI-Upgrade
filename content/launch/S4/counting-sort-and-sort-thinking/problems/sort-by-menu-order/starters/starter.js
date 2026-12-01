const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, the n orders, then the m menu codes.
  // Return the text to print.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
