const data = require("fs").readFileSync(0, "utf8").split("\n");

function battingOrder(note) {
  const names = note
    .split(",")
    .filter(Boolean)
    .map((piece) => piece.split(" ").filter(Boolean).join(" "));
  if (names.length === 0) return "NONE";
  return `${names.join(" > ")} | last: ${names.at(-1)}`;
}

const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) out.push(battingOrder(data[i] ?? ""));
console.log(out.join("\n"));
