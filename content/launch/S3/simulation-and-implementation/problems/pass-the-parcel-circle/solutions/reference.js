// Steps reach 2147483647 in size, far below 2^53, so plain numbers are exact.
// JavaScript's % keeps the sign of s, so a negative remainder is fixed by + m.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const kids = [];
for (let i = 1; i <= n; i++) kids.push(i);
const reduce = (s, m) => {
  const r = s % m;
  return r < 0 ? r + m : r;
};
let idx = 0;
const left = [];
for (let j = 0; j < n - 1; j++) {
  const s = Number(data[1 + j]);
  const m = kids.length;
  idx = (idx + reduce(s, m)) % m;
  left.push(kids[idx]);
  kids.splice(idx, 1);
  if (idx === kids.length) idx = 0;
}
process.stdout.write(left.join(" ") + "\n" + kids[0] + "\n");
