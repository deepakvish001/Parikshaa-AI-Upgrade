const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the line s of B and G. Return the line to
  // print: the length of the longest even group and its first position, or "0 0".
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
