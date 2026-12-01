const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Marks are 0..100, so 101 boxes: cnt[v] = how many students got mark v.
const cnt = new Array(101).fill(0);
for (let i = 1; i <= n; i++) cnt[Number(data[i])]++;
// Walk the boxes from 0 up and write each mark as many times as it was counted.
const out = [];
for (let v = 0; v <= 100; v++) {
  for (let t = 0; t < cnt[v]; t++) out.push(v);
}
process.stdout.write(out.join(" ") + "\n");
