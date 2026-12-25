function readFee(text) {
  if (text.trim() === "") return "blank";
  const n = parseInt(text, 10);
  if (Number.isInteger(n) && n >= 0) return "ok " + n;
  const m = parseInt(text, 10);
  if (m >= 0) return "check " + m;
  return "reject";
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const out = [];
for (let i = 1; i <= q; i++) out.push(readFee(JSON.parse(lines[i])));
console.log(out.join("\n"));
