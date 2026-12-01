// Lowest and highest point of the running change, both starting at 0.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  pos++;
  const s = data[pos++];
  let cur = 0, low = 0, high = 0;
  for (let i = 0; i < s.length; i++) {
    cur += s[i] === "+" ? 1 : -1;
    if (cur < low) low = cur;
    if (cur > high) high = cur;
  }
  out.push(-low + " " + (-low + high));
}
process.stdout.write(out.join("\n") + "\n");
