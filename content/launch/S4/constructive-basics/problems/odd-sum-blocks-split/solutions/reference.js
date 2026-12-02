const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let c = 0; c < t; c++) {
  const n = data[pos++], k = data[pos++];
  // the page numbers (1-based) of the odd entries; -3 % 2 is -1 in JavaScript, so test "not 0"
  const odd = [];
  for (let i = 0; i < n; i++) {
    if (data[pos++] % 2 !== 0) odd.push(i + 1);
  }
  const cnt = odd.length;
  if (cnt >= k && (cnt - k) % 2 === 0) {
    out.push("YES");
    const ends = odd.slice(0, k - 1);
    ends.push(n);
    out.push(ends.join(" "));
  } else {
    out.push("NO");
  }
}
process.stdout.write(out.join("\n") + "\n");
