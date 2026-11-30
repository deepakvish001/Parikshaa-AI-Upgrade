const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function walk(n, depth, lines) {
  // This call starts: print it, 2 spaces for every level above it.
  lines.push("  ".repeat(depth) + "walk(" + n + ")");
  // Base case: walk(0) and walk(1) are leaves. They count only themselves.
  if (n < 2) return 1;
  // Leap of faith: each child prints its whole subtree and returns its number of calls.
  const left = walk(n - 1, depth + 1, lines);
  const right = walk(n - 2, depth + 1, lines);
  return 1 + left + right;
}

const t = Number(data[0]);
const lines = [];
for (let q = 0; q < t; q++) {
  const calls = walk(Number(data[1 + q]), 0, lines);
  lines.push("calls: " + calls);
}
process.stdout.write(lines.join("\n") + "\n");
