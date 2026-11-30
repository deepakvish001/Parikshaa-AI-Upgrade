const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function solve(n, s) {
  // TODO: s is the belt of '0' (raw) and '1' (ripe).
  // Return [best score, smallest divider p].
  return [0, 0];
}

process.stdout.write(solve(Number(data[0]), data[1]).join(" ") + "\n");
