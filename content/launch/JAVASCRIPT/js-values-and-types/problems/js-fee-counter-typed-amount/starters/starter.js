// TODO: return "blank", "ok n", "check m" or "reject"
function readFee(text) {
  return "";
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const out = [];
for (let i = 1; i <= q; i++) out.push(readFee(JSON.parse(lines[i])));
console.log(out.join("\n"));
