// TODO: return [machineResult, trueTotal, firstStringPosition]
function audit(parts) {
  return ["", 0, 0];
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const out = [];
for (let i = 1; i <= q; i++) out.push(audit(JSON.parse(lines[i])).join(" "));
console.log(out.join("\n"));
