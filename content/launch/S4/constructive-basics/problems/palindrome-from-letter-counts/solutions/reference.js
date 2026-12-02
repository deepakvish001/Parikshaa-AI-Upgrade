const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const t = Number(data[0]);
const out = [];
let pos = 1;
for (let tc = 0; tc < t; tc++) {
  const c = [];
  for (let i = 0; i < 26; i++) c.push(Number(data[pos + i]));
  pos += 26;
  // Every letter is used in mirror pairs, except at most 1 letter for the middle cell.
  const odd = [];
  for (let i = 0; i < 26; i++) if (c[i] % 2 === 1) odd.push(i);
  if (odd.length > 1) {
    out.push("-1");
    continue;
  }
  let left = "";
  for (let i = 0; i < 26; i++) left += String.fromCharCode(97 + i).repeat(Math.floor(c[i] / 2));
  const mid = odd.length === 1 ? String.fromCharCode(97 + odd[0]) : "";
  out.push(left + mid + left.split("").reverse().join(""));
}
process.stdout.write(out.join("\n") + "\n");
