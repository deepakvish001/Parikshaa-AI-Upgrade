const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, the n * m rack numbers row by row, q, then the
  // q requests. Return the text to print: 1 line per request.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
