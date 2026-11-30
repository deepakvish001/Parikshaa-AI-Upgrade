const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function pickTeams(n, k, start, cur, lines) {
  // Base case: the team has k players, so cur is one finished team.
  if (cur.length === k) {
    lines.push(cur.join(" "));
    return 1;
  }
  const need = k - cur.length;
  let ways = 0;
  // Try players after the last pick; p goes up to n - need + 1 so enough players are left (prune).
  for (let p = start; p <= n - need + 1; p++) {
    cur.push(p);
    ways += pickTeams(n, k, p + 1, cur, lines);
    cur.pop();
  }
  return ways;
}

const n = Number(data[0]);
const k = Number(data[1]);
const lines = [];
const count = pickTeams(n, k, 1, [], lines);
lines.push(String(count));
process.stdout.write(lines.join("\n") + "\n");
