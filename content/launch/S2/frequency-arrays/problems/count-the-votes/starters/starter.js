const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return an array cnt with m + 1 boxes, where cnt[c] is the number of votes for candidate c.
// Box 0 is not used.
function countVotes(votes, m) {
  const cnt = new Array(m + 1).fill(0);
  // TODO: your code here
  return cnt;
}

const n = Number(data[0]), m = Number(data[1]);
const votes = new Array(n);
for (let i = 0; i < n; i++) votes[i] = Number(data[2 + i]);
const cnt = countVotes(votes, m);
const out = [];
for (let c = 1; c <= m; c++) out.push(String(cnt[c]));
process.stdout.write(out.join(" ") + "\n");
