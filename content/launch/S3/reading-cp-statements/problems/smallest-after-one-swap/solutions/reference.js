const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const s = data[pos++].split("");
  const goal = [...s].sort(); // digits sort as characters in the right order
  let i = 0;
  while (i < n && s[i] === goal[i]) i++;
  if (i < n) {
    let j = n - 1; // the last copy of goal[i]
    while (s[j] !== goal[i]) j--;
    [s[i], s[j]] = [s[j], s[i]];
  }
  out.push(s.join(""));
}
process.stdout.write(out.join("\n") + "\n");
