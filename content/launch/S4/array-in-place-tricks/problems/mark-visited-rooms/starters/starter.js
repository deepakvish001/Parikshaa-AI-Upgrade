const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n notes. Return the line to print:
  // how many different rooms were visited, and the first repeated room.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
