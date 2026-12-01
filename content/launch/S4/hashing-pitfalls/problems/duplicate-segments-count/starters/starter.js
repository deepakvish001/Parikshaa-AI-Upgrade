const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then 4 numbers x1 y1 x2 y2 per segment.
  // Return the number of pairs of identical segments.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
