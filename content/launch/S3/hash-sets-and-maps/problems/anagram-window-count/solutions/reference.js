const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const s = data[0], p = data[1];
const n = s.length, m = p.length;
const need = new Array(26).fill(0), have = new Array(26).fill(0);
for (let i = 0; i < m; i++) need[p.charCodeAt(i) - 97]++;
let match = need.filter((x) => x === 0).length;
let count = 0, first = -1;
for (let r = 0; r < n; r++) {
  const c = s.charCodeAt(r) - 97;
  if (have[c] === need[c]) match--;
  have[c]++;
  if (have[c] === need[c]) match++;
  if (r >= m) {
    const d = s.charCodeAt(r - m) - 97;
    if (have[d] === need[d]) match--;
    have[d]--;
    if (have[d] === need[d]) match++;
  }
  if (r >= m - 1 && match === 26) {
    count++;
    if (first === -1) first = r - m + 2;
  }
}
process.stdout.write(`${count} ${first}\n`);
