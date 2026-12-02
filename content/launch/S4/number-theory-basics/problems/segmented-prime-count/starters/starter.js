const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: t, then L R for each window (up to 10^12, still exact
  // as a Number). Return the text to print: 1 count per line.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
