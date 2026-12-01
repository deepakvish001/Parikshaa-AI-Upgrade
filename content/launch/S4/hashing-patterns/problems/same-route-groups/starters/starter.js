const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then for each commuter k and the k stop codes.
  // Return the line to print: the number of groups and the size of the largest group.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
