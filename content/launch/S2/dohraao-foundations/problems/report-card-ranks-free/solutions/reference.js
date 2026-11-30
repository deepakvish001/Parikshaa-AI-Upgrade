const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAX_MARK = 100;

function ranksOf(marks) {
  // cnt[v]: how many students got exactly v marks.
  const cnt = new Array(MAX_MARK + 2).fill(0);
  for (const v of marks) cnt[v] += 1;
  // more[v]: how many students got more than v marks (a suffix sum of cnt).
  const more = new Array(MAX_MARK + 2).fill(0);
  for (let v = MAX_MARK - 1; v >= 0; v--) more[v] = more[v + 1] + cnt[v + 1];
  return marks.map((v) => 1 + more[v]);
}

const n = Number(data[0]);
const marks = [];
for (let k = 1; k <= n; k++) marks.push(Number(data[k]));
process.stdout.write(ranksOf(marks).join(" ") + "\n");
