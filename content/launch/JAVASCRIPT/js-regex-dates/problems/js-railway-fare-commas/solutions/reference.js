const lines = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.replace(/\r$/, ""));

function addCommas(line) {
  return line.replace(/(?<=Rs )\d+/g, (digits) => digits.replace(/\B(?=(?:\d\d)*\d{3}$)/g, ","));
}

const n = Number(lines[0]);
const out = [];
for (let i = 1; i <= n; i++) out.push(addCommas(lines[i] || ""));
console.log(out.join("\n"));
