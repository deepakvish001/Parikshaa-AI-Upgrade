const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then s e for each booking. Return the line to
  // print: the most rooms in use at once and the first minute of it.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
