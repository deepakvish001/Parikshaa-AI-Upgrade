const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Marks are 0 to 100, so 101 boxes. Then walk the boxes from small to large
// and keep the first box with the biggest count: strict > keeps the smallest mark on a tie.
function mostCommonMark(marks) {
  const cnt = new Array(101).fill(0);
  for (let i = 0; i < marks.length; i++) {
    const x = marks[i];
    cnt[x]++;
  }
  let best = 0;
  for (let v = 1; v <= 100; v++) {
    if (cnt[v] > cnt[best]) best = v;
  }
  return { mark: best, count: cnt[best] };
}

const n = Number(data[0]);
const marks = new Array(n);
for (let i = 0; i < n; i++) marks[i] = Number(data[1 + i]);
const r = mostCommonMark(marks);
process.stdout.write(r.mark + " " + r.count + "\n");
