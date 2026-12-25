const lines = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.trim());

function followUps(start, gap, count) {
  // TODO: your code here
  return [];
}

const q = Number(lines[0]);
const out = [];
for (let i = 1; i <= q; i++) {
  const [start, gap, count] = lines[i].split(" ");
  out.push(followUps(start, Number(gap), Number(count)).join(" "));
}
console.log(out.join("\n"));
