const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: t, then for each test n, x and the n skills.
  // Return the text to print: the most ready squads, 1 line per test.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
