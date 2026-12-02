const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(data) {
  // TODO: data is every token: q, then the q order sizes x (up to 10^18, past 2^53: use BigInt).
  // Return the q answer lines (YES or the next power of two), joined by newlines.
  return "";
}

process.stdout.write(String(solve(data)) + "\n");
