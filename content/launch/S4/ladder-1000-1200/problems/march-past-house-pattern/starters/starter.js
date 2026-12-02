const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input. Return the text to print.
  // read n, k and the string s, then print the fewest children who must change
  // so that some k neighbours are in step.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
