const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function derbyPlan(limit, a, b, kind, slips) {
  const fish = [[], []];
  kind.forEach((k, i) => fish[k - 1].push(slips[i]));
  const pre = fish.map((list) => {
    list.sort((x, y) => x - y);
    const sums = [0];
    for (const s of list) sums.push(sums[sums.length - 1] + s);
    return sums;
  });
  let total = 0, penalty = 0;
  for (let i = 0; i <= fish[0].length && i * a <= limit; i++) {
    const j = Math.min(fish[1].length, Math.floor((limit - i * a) / b));
    const cost = (a * i * (i + 1)) / 2 + j * i * a + (b * j * (j + 1)) / 2 + 20 * (pre[0][i] + pre[1][j]);
    if (i + j > total || (i + j === total && cost < penalty)) {
      total = i + j;
      penalty = cost;
    }
  }
  return [total, penalty];
}

const [n, limit, a, b] = data;
const kind = [], slips = [];
for (let i = 0; i < n; i++) {
  kind.push(data[4 + 2 * i]);
  slips.push(data[5 + 2 * i]);
}
console.log(derbyPlan(limit, a, b, kind, slips).join(" "));
