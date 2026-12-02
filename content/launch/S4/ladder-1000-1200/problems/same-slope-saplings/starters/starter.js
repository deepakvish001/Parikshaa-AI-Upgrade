const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // read n and the n heights, then print how many pairs of saplings i < j
  // rise by exactly 1 cm per place: a[j] - a[i] == j - i.
  // TODO
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
