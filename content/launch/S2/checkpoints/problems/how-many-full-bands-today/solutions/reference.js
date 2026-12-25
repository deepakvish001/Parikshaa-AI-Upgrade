const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fullBands(m, p) {
  const have = new Array(m + 1).fill(0);
  for (const x of p) have[x]++;
  let best = have[1];
  for (let k = 2; k <= m; k++) if (have[k] < best) best = have[k];
  return best;
}

const [n, m] = data;
console.log(fullBands(m, data.slice(2, 2 + n)));
