const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = [], b = [];   // costs of student i to centre A and to centre B
for (let i = 0; i < 2 * n; i++) {
  a.push(data[1 + 2 * i]);
  b.push(data[2 + 2 * i]);
}
let total = 0;
// TODO: send exactly n students to each centre with the least total cost
process.stdout.write(total + "\n");
