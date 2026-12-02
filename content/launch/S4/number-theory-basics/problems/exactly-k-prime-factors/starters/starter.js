const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// TODO: anything you want to prepare once, before the questions
const q = data[0];
const out = [];
for (let j = 0; j < q; j++) {
  const n = data[1 + 2 * j], k = data[2 + 2 * j];
  out.push(0);   // TODO: how many x from 1 to n have exactly k distinct prime factors
}
process.stdout.write(out.join("\n") + "\n");
