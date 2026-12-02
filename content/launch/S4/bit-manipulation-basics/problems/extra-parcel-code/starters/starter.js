const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token: n, the n morning codes, then the n + 1 evening codes.
  // Codes go up to 10^18, past 2^53: use BigInt. Return the extra code.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
