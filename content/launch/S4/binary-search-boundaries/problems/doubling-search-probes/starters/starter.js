const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, q, the n card numbers, then the q asked numbers. Return the text to
  // print: for each asked number, the position (or -1) and the number of looks on its own line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
