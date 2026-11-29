const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const cnt = new Array(26).fill(0);
  for (let i = 0; i < a.length; i++) cnt[a.charCodeAt(i) - 97]++;
  for (let i = 0; i < b.length; i++) cnt[b.charCodeAt(i) - 97]--;
  for (let k = 0; k < 26; k++) {
    if (cnt[k] !== 0) return false;
  }
  return true;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(isAnagram(data[1 + 2 * k], data[2 + 2 * k]) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
