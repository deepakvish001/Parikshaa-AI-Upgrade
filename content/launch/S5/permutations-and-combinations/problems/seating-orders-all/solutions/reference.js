const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function seatAll(names, used, cur, lines) {
  const n = names.length;
  // Base case: every chair has a guest, so cur is one finished order.
  if (cur.length === n) {
    lines.push(cur.join(" "));
    return 1;
  }
  let ways = 0;
  // Try the free guests on the next chair in input order, and free each one after its call (backtrack).
  for (let g = 0; g < n; g++) {
    if (used[g]) continue;
    used[g] = true;
    cur.push(names[g]);
    ways += seatAll(names, used, cur, lines);
    cur.pop();
    used[g] = false;
  }
  return ways;
}

const n = Number(data[0]);
const names = data.slice(1, 1 + n);
const lines = [];
const count = seatAll(names, new Array(n).fill(false), [], lines);
lines.push(String(count));
process.stdout.write(lines.join("\n") + "\n");
