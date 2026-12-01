const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n words. Return the number of pairs
  // i < j where word j is word i read backwards.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
