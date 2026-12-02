const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // read n and L, then n codes of length L; print how many pairs of codes
  // differ in exactly 1 place.
  // TODO
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
