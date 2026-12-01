const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token: n, q, the n wall words, then the q called words.
  // Return the lines to print: for each called word, how many wall words are its anagrams.
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
