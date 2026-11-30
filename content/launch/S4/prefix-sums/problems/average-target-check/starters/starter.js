const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function solve(data) {
  // TODO: data holds every token: n, q, the readings, then q triples l r k.
  // Return one line per query: YES or NO.
  return [];
}

process.stdout.write(solve(data).join("\n") + "\n");
