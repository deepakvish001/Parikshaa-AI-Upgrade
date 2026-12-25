const lines = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.replace(/\r$/, ""));

function fixDates(line) {
  const two = (s) => s.padStart(2, "0");
  return line.replace(/(?<![\d/])(\d{1,2})\/(\d{1,2})\/(\d{4})(?![\d/])/g, (all, d, m, y) => `${y}-${two(m)}-${two(d)}`);
}

const n = Number(lines[0]);
const out = [];
for (let i = 1; i <= n; i++) out.push(fixDates(lines[i] || ""));
console.log(out.join("\n"));
