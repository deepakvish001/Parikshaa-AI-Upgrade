const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestTotal(values, labels, m, c) {
  const order = values.map((v, i) => i).sort((a, b) => values[b] - values[a]);
  const used = new Map();
  let total = 0;
  let picked = 0;
  for (const i of order) {
    const have = used.get(labels[i]) || 0;
    if (have >= c) continue;
    used.set(labels[i], have + 1);
    total += values[i];
    if (++picked === m) break;
  }
  return total;
}

const [n, m, c] = data;
console.log(String(bestTotal(data.slice(3, 3 + n), data.slice(3 + n), m, c)));
