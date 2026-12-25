const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestBox(k, bonus, kind, value) {
  const top = new Array(bonus.length).fill(-1);
  for (let i = 0; i < kind.length; i++) {
    const t = kind[i] - 1;
    if (top[t] < 0 || value[i] > value[top[t]]) top[t] = i;
  }
  const key = Float64Array.from(value);
  for (let t = 0; t < bonus.length; t++) {
    if (top[t] >= 0) key[top[t]] += bonus[t];
  }
  key.sort();
  let score = 0;
  for (let i = 0; i < k; i++) score += key[key.length - 1 - i];
  return score;
}

const [n, m, k] = d;
const kind = [];
const value = [];
for (let i = 0; i < n; i++) {
  kind.push(d[3 + m + 2 * i]);
  value.push(d[4 + m + 2 * i]);
}
console.log(String(bestBox(k, d.slice(3, 3 + m), kind, value)));
