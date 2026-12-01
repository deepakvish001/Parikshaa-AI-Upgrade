const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const s = new Array(n);
for (let i = 0; i < n; i++) s[i] = Number(data[1 + i]);
// Sort the team positions by score, highest first; each position still points at its team.
const order = Array.from({ length: n }, (_, i) => i);
order.sort((x, y) => s[y] - s[x]);
const ans = new Array(n);
let rank = 0, prev = -1;
for (const i of order) {
  if (s[i] !== prev) {
    rank++;
    prev = s[i];
  }
  ans[i] = rank;
}
process.stdout.write(ans.join(" ") + "\n");
