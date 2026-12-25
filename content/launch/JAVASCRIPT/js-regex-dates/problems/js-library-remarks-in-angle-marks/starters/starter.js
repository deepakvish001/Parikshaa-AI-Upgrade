const lines = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.replace(/\r$/, ""));

function remarks(line) {
  // TODO: your code here
  return [];
}

const n = Number(lines[0]);
const out = [];
for (let i = 1; i <= n; i++) {
  const found = remarks(lines[i] || "");
  out.push([found.length, ...found].join("|"));
}
console.log(out.join("\n"));
