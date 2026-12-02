const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: q, then the q trip lengths n. Return the text to print:
  // 1 line per query, "gap p r" or -1.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
