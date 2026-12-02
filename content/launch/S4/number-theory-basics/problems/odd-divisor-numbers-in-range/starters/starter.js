const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then q pairs l r. Return the text to print:
  // for each pair, how many lockers from l to r are open at the end.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
