const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One box per candidate number. Box 0 is never used, so we make m + 1 boxes:
// then box m exists and candidate c lives in box c.
function countVotes(votes, m) {
  const cnt = new Array(m + 1).fill(0);
  for (let i = 0; i < votes.length; i++) {
    const v = votes[i];
    cnt[v]++;
  }
  return cnt;
}

const n = Number(data[0]), m = Number(data[1]);
const votes = new Array(n);
for (let i = 0; i < n; i++) votes[i] = Number(data[2 + i]);
const cnt = countVotes(votes, m);
const out = [];
for (let c = 1; c <= m; c++) out.push(String(cnt[c]));
process.stdout.write(out.join(" ") + "\n");
