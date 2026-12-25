const lines = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.replace(/\r$/, ""));

function readTicket(line) {
  const m = line.match(/^(?<train>\d{5}) (?<coach>[A-Z]\d{1,2})-(?<seat>\d{1,2}) (?<from>[A-Z]{2,4})>(?<to>[A-Z]{2,4})$/);
  if (m === null) return null;
  const { train, coach, seat, from, to } = m.groups;
  return { train, coach, seat: Number(seat), from, to };
}

const n = Number(lines[0]);
const out = [];
for (let i = 1; i <= n; i++) {
  const t = readTicket(lines[i]);
  out.push(t === null ? "INVALID" : [t.train, t.coach, t.seat, t.from, t.to].join(" "));
}
console.log(out.join("\n"));
