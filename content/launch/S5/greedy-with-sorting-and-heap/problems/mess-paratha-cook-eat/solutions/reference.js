const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One tawa: the plates are cooked one after another, from minute 0.
// Friend i's plate takes cook[i] minutes on the tawa, then the friend eats for eat[i] minutes.
// Exchange argument: the slowest eater should get the plate first, so sort by eat, largest first.
// Every time here stays below 2^53, so a Number is exact.
function finishTime(cook, eat) {
  const order = cook.map((_, i) => i).sort((x, y) => eat[y] - eat[x]);
  let clock = 0;
  let best = 0;
  for (const i of order) {
    clock += cook[i];
    best = Math.max(best, clock + eat[i]);
  }
  return best;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const cook = new Array(n);
  const eat = new Array(n);
  for (let i = 0; i < n; i++) {
    cook[i] = Number(data[pos++]);
    eat[i] = Number(data[pos++]);
  }
  out.push(String(finishTime(cook, eat)));
}
process.stdout.write(out.join("\n") + "\n");
