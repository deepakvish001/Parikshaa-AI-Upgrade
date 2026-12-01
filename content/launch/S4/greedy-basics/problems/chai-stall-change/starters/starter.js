const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n notes. Return "YES" if every
  // customer can get the right change, or the number of the first customer who cannot.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
