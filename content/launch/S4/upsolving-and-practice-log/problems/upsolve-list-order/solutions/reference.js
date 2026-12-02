const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let c = 0; c < t; c++) {
  const n = Number(data[pos++]);
  const d = [];
  for (let i = 0; i < n; i++) d.push(Number(data[pos++]));
  const s = data[pos++];
  let hard = -1; // the largest solved difficulty, -1 if none
  for (let i = 0; i < n; i++) if (s[i] === "1" && d[i] > hard) hard = d[i];
  const rest = [];
  for (let i = 0; i < n; i++) if (s[i] === "0") rest.push(i);
  rest.sort((a, b) => (d[a] - d[b]) || (a - b));
  const pick = [];
  let above = 0;
  for (const i of rest) {
    if (d[i] <= hard) pick.push(i);
    else if (above < 2) { pick.push(i); above++; }
  }
  out.push(pick.length === 0 ? "none" : pick.map((i) => String.fromCharCode(65 + i)).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
