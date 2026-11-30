const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function paintFrom(pos, colours, pattern, cur, lines) {
  const n = pattern.length;
  // Base case: every stall has a colour, and every pair of neighbours was checked on the way.
  if (pos === n) {
    lines.push(cur.join(""));
    return 1;
  }
  let ways = 0;
  // A pre-coloured stall has one choice; a free stall '?' tries every colour in the given order.
  const choices = pattern[pos] === "?" ? colours : pattern[pos];
  for (const x of choices) {
    // Check at once: the left neighbour is already painted.
    if (pos > 0 && cur[pos - 1] === x) continue;
    cur.push(x);
    ways += paintFrom(pos + 1, colours, pattern, cur, lines);
    cur.pop(); // backtrack
  }
  return ways;
}

const colours = data[2];
const pattern = data[3];
const lines = [];
const count = paintFrom(0, colours, pattern, [], lines);
lines.push(String(count));
process.stdout.write(lines.join("\n") + "\n");
