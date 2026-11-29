let s = require("fs").readFileSync(0, "utf8").split("\n")[0];
if (s.endsWith("\r")) s = s.slice(0, -1);

// 0 = capital letter, 1 = small letter, 2 = digit, 3 = anything else (spaces too).
function groupOf(c) {
  if (c >= "A" && c <= "Z") return 0;
  if (c >= "a" && c <= "z") return 1;
  if (c >= "0" && c <= "9") return 2;
  return 3;
}

function countGroups(s) {
  const cnt = [0, 0, 0, 0];
  for (const c of s) cnt[groupOf(c)]++;
  return cnt;
}

process.stdout.write(countGroups(s).join(" ") + "\n");
