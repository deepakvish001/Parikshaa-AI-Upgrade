const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the string s. Return the number of
  // chunks with as many vowels as consonants.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
