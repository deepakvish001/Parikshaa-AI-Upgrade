const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const n = Number(data[pos++]), m = Number(data[pos++]);
const t = data[pos++];
function countTiles(w) {
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < w.length; i++) cnt[w.charCodeAt(i) - 97]++;
  return cnt;
}
// The signature lists each letter that occurs, in a..z order, with its count: "a1l1m1".
function signatureOf(cnt) {
  let s = "";
  for (let ch = 0; ch < 26; ch++) if (cnt[ch] > 0) s += String.fromCharCode(97 + ch) + cnt[ch];
  return s;
}
const teamA = data.slice(pos, pos + n);
const teamB = data.slice(pos + n, pos + n + m);
const tcount = countTiles(t);
const group = new Map();
for (const b of teamB) {
  const sig = signatureOf(countTiles(b));
  group.set(sig, (group.get(sig) || 0) + 1);
}
// at most 10^10 pairs, far below 2^53, so a Number counts them exactly
let ans = 0;
for (const a of teamA) {
  const acount = countTiles(a);
  const need = new Array(26);
  let ok = true;
  for (let ch = 0; ch < 26; ch++) {
    need[ch] = tcount[ch] - acount[ch];
    if (need[ch] < 0) ok = false;
  }
  if (ok) ans += group.get(signatureOf(need)) || 0;
}
process.stdout.write(ans + "\n");
