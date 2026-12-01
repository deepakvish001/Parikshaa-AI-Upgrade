const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let truck = 0; truck < t; truck++) {
  const n = Number(data[pos++]);
  let total = 0;
  for (let i = 0; i < n; i++) total += Number(data[pos++]);
  out.push(String(total));
}
// all totals on 1 line, separated by single spaces
process.stdout.write(out.join(" ") + "\n");
