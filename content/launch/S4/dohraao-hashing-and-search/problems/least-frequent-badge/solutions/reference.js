const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Badges go up to 10^9, too big for an array index, so a Map maps badge -> times seen.
const seen = new Map();
for (let i = 1; i <= n; i++) {
  const b = Number(data[i]);
  seen.set(b, (seen.get(b) || 0) + 1);
}
// Every count is at most n, so n + 1 is larger than any real count.
let best = 0;
let bestCount = n + 1;
for (const [b, c] of seen) {
  // Fewer times wins; on equal times the smaller badge wins.
  if (c < bestCount || (c === bestCount && b < best)) {
    best = b;
    bestCount = c;
  }
}
process.stdout.write(best + " " + bestCount + "\n");
