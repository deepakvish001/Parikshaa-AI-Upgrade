const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // read n and the n sack weights; Ramu loads sacks 1, 3, 5, ... and Shamu
  // sacks 2, 4, 6, ...; print how many stretches l..r give both brothers the same total.
  // TODO
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
