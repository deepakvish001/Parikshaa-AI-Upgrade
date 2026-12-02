const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: read the house letters s, q and the q questions l r.
  // For each question, print how many matching neighbour pairs lie fully inside l..r.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
