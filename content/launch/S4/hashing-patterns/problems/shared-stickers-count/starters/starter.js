const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, m, then both lists of ids. Return the number
  // of pages: pairs of equal ids, each sticker used once.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
