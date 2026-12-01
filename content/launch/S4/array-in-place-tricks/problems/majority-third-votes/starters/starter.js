const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function solve(n, votes) {
  // TODO: return the ids with more than n / 3 votes, in increasing order (empty if none).
  return [];
}

const n = data[0];
const votes = data.slice(1, 1 + n);
const w = solve(n, votes);
process.stdout.write((w.length ? w.join(" ") : "") + "\n"); // TODO: print -1 when w is empty
