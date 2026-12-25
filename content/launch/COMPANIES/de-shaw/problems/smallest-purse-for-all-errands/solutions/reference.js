const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestPurse(need, change) {
  const gain = [], loss = [];
  for (let i = 0; i < need.length; i++) (change[i] >= 0 ? gain : loss).push([need[i], change[i]]);
  gain.sort((x, y) => x[0] - y[0]);
  loss.sort((x, y) => y[0] + y[1] - (x[0] + x[1]));
  let have = 0, start = 0;
  for (const [a, c] of gain.concat(loss)) {
    start = Math.max(start, a - have);
    have += c;
  }
  return start;
}

const need = [], change = [];
for (let i = 0; i < data[0]; i++) {
  need.push(data[1 + 2 * i]);
  change.push(data[2 + 2 * i]);
}
console.log(String(smallestPurse(need, change)));
