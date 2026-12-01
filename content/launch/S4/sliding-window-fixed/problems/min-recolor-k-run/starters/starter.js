const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, k, then the fence string. Return the line to
  // print: the fewest repaints that give k blue planks in a row.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
