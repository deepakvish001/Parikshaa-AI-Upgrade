const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, the n newspaper words, m, the m headline words.
  // Return "YES" or "NO <first missing word>".
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
