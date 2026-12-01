const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token of the input: n, then the n positions. Return the widest gap
  // between 2 neighbouring posts (0 if there is only 1 post).
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
