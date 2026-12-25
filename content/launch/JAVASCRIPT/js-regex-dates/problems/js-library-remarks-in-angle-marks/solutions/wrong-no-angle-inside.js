const lines = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.replace(/\r$/, ""));

function remarks(line) {
  return Array.from(line.matchAll(/<<([^<>]*)>>/g), (m) => m[1]);
}

const n = Number(lines[0]);
const out = [];
for (let i = 1; i <= n; i++) {
  const found = remarks(lines[i] || "");
  out.push([found.length, ...found].join("|"));
}
console.log(out.join("\n"));
