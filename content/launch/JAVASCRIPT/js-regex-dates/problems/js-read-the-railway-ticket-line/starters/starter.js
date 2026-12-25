const lines = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.replace(/\r$/, ""));

function readTicket(line) {
  // TODO: your code here
  return null;
}

const n = Number(lines[0]);
const out = [];
for (let i = 1; i <= n; i++) {
  const t = readTicket(lines[i]);
  out.push(t === null ? "INVALID" : [t.train, t.coach, t.seat, t.from, t.to].join(" "));
}
console.log(out.join("\n"));
