const lines = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.trim());

function followUps(start, gap, count) {
  const [year, month, day] = start.split("-").map(Number);
  const lengthOf = (y, m) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const atEnd = day === lengthOf(year, month - 1);
  const result = [];
  let current = day;
  for (let i = 1; i <= count; i++) {
    const target = month - 1 + gap * i;
    const last = lengthOf(year, target);
    current = atEnd ? last : Math.min(current, last);
    const date = new Date(Date.UTC(year, target, current));
    result.push(date.toISOString().slice(0, 10));
  }
  return result;
}

const q = Number(lines[0]);
const out = [];
for (let i = 1; i <= q; i++) {
  const [start, gap, count] = lines[i].split(" ");
  out.push(followUps(start, Number(gap), Number(count)).join(" "));
}
console.log(out.join("\n"));
