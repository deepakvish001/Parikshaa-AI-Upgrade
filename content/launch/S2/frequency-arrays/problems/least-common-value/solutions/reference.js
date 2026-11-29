const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAXV = 1000;

function leastCommon(a) {
  const cnt = new Array(MAXV + 1).fill(0);
  for (const x of a) cnt[x]++;
  // Start bestCount above any real count. Skip boxes with 0: those stamps nobody has.
  // Walking up with strict < keeps the smaller number on a tie.
  let best = 0;
  let bestCount = a.length + 1;
  for (let v = 1; v <= MAXV; v++) {
    if (cnt[v] > 0 && cnt[v] < bestCount) {
      best = v;
      bestCount = cnt[v];
    }
  }
  return best;
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
process.stdout.write(leastCommon(a) + "\n");
