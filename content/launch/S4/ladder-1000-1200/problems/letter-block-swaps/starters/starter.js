const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // read q, then q pairs of words s and t; for each pair print YES if the
  // board s can be turned into t with the 2 moves, otherwise NO.
  // TODO
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
