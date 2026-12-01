// 1 count table for the whole input; after each bus only its own cells go back to 0.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const cnt = new Int32Array(1000001);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const start = pos;
  pos += n;
  let bestV = 0;
  let bestC = 0;
  for (let i = start; i < pos; i++) {
    const x = Number(data[i]);
    cnt[x]++;
    const c = cnt[x];
    if (c > bestC || (c === bestC && x < bestV)) {
      bestV = x;
      bestC = c;
    }
  }
  out.push(`${bestV} ${bestC}`);
  for (let i = start; i < pos; i++) cnt[Number(data[i])] = 0;
}
process.stdout.write(out.join("\n") + "\n");
