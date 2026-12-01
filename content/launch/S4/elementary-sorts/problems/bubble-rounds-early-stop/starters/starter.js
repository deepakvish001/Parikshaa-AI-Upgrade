const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n heights. Return the number of passes bubble sort with the early stop makes.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
