const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then x y for each post. Return the number of
  // pairs on 1 straight line (same x or same y) that are not at the same spot.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
