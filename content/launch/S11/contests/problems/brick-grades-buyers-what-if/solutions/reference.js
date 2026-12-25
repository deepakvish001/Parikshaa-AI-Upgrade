const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// buyers holds [mask, need], questions holds [g, v]. Return the answers.
function whatIf(k, stock, buyers, questions) {
  const size = 1 << k;
  const inside = new Float64Array(size);
  const have = new Float64Array(size);
  let total = 0;
  for (const [mask, need] of buyers) {
    inside[mask] += need;
    total += need;
  }
  for (let g = 0; g < k; g++)
    for (let c = 0; c < size; c++)
      if ((c >> g) & 1) {
        inside[c] += inside[c ^ (1 << g)];
        have[c] = have[c ^ (1 << g)] + stock[g];
      }
  const without = new Array(k).fill(Infinity);
  const withIt = new Array(k).fill(Infinity);
  for (let g = 0; g < k; g++) {
    for (let c = 0; c < size; c++) {
      const value = have[c] + total - inside[c];
      if ((c >> g) & 1) withIt[g] = Math.min(withIt[g], value - stock[g]);
      else without[g] = Math.min(without[g], value);
    }
  }
  return questions.map(([g, v]) => Math.min(without[g], withIt[g] + v));
}

const [k, n, q] = data;
const stock = data.slice(3, 3 + k);
let at = 3 + k;
const buyers = [];
for (let i = 0; i < n; i++, at += 2) buyers.push([data[at], data[at + 1]]);
const questions = [];
for (let j = 0; j < q; j++, at += 2) questions.push([data[at], data[at + 1]]);
console.log(whatIf(k, stock, buyers, questions).join("\n"));
