const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w has k marks, c has n card numbers. Return [score, teams].
function bestTeams(n, k, w, c) {
  const size = 1 << k;
  const have = new Int32Array(size), value = new Int32Array(size);
  for (const x of c) have[x]++;
  for (let j = 0; j < k; j++) {
    const b = 1 << j;
    for (let s = 0; s < size; s += 2 * b)
      for (let i = s; i < s + b; i++) have[i] += have[i + b];
    for (let i = 0; i < b; i++) value[i + b] = value[i] + w[j];
  }
  let best = 0, many = 0;
  for (let m = 0; m < size; m++) {
    if (have[m] < 2) continue;
    if (value[m] > best) {
      best = value[m];
      many = 0;
    }
    if (value[m] === best) many += (have[m] * (have[m] - 1)) / 2;
  }
  return [best, many];
}

const n = data[0], k = data[1];
const w = data.slice(2, 2 + k);
const c = data.slice(2 + k, 2 + k + n);
console.log(bestTeams(n, k, w, c).join(" "));
