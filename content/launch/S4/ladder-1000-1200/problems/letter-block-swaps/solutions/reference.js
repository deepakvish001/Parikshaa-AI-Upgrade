const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const out = [];
for (let c = 0; c < q; c++) {
  const s = data[1 + 2 * c], t = data[2 + 2 * c];
  const cs = new Array(26).fill(0), ct = new Array(26).fill(0); // fresh counts for every case
  for (let i = 0; i < s.length; i++) cs[s.charCodeAt(i) - 97]++;
  for (let i = 0; i < t.length; i++) ct[t.charCodeAt(i) - 97]++;
  let sameLetters = true;
  for (let i = 0; i < 26; i++) if ((cs[i] > 0) !== (ct[i] > 0)) sameLetters = false;
  const a = cs.slice().sort((x, y) => x - y), b = ct.slice().sort((x, y) => x - y);
  const sameCounts = a.every((v, i) => v === b[i]);
  out.push(sameLetters && sameCounts ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
