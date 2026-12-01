const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const s = data[pos++];
  const c = data[pos++];
  const n = s.length;
  const parts = [];
  let i = 0;
  while (i < n) {
    // Find the end j of the run that starts at i.
    let j = i;
    while (j < n && s[j] === s[i]) j++;
    parts.push(s[i] + String(j - i));
    i = j;
  }
  // The right code is unique: compare the 2 strings.
  out.push(parts.join("") === c ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
