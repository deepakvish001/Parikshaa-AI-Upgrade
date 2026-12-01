// True if deleting exactly 1 letter of s[lb .. lb + len] gives s[wb .. wb + len - 1].
function oneOff(s, wb, lb, len) {
  let i = 0;
  while (i < len && s[wb + i] === s[lb + i]) i++;
  for (let k = i; k < len; k++) if (s[wb + k] !== s[lb + k + 1]) return false;
  return true;
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const s = data[pos++];
  let ans = false;
  // After exactly 1 deletion the length is n - 1 = 2m with m >= 1: n odd, n >= 3.
  if (n % 2 === 1 && n >= 3) {
    const m = Math.floor(n / 2);
    ans = oneOff(s, 0, m, m) || oneOff(s, m + 1, 0, m);
  }
  out.push(ans ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
