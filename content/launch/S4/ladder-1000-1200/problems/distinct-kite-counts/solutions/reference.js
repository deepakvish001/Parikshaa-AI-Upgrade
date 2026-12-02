const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const t = Number(data[0]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const s = data[1 + tc];
  const cnt = new Array(26).fill(0); // a fresh count for every test case
  for (let i = 0; i < s.length; i++) cnt[s.charCodeAt(i) - 97]++;
  const counts = cnt.filter((c) => c > 0).sort((a, b) => b - a); // largest counts first
  const used = new Set();
  let removed = 0;
  for (const c of counts) {
    let keep = c;
    while (keep > 0 && used.has(keep)) keep--;
    removed += c - keep;
    if (keep > 0) used.add(keep); // 0 may repeat: that colour leaves the display
  }
  out.push(String(removed));
}
process.stdout.write(out.join("\n") + "\n");
