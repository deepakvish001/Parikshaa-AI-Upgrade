const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function sentBack(c, groups, questions) {
  const k = c.length;
  const full = 1 << k;
  const shortage = new Float64Array(full);
  for (const [mask, amount] of groups) shortage[mask] += amount;
  for (let j = 0; j < k; j++) {
    for (let s = 0; s < full; s++) if ((s >> j) & 1) shortage[s] += shortage[s ^ (1 << j)];
  }
  const room = new Float64Array(full);
  for (let s = 1; s < full; s++) room[s] = room[s & (s - 1)] + c[31 - Math.clz32(s & -s)];
  for (let s = 0; s < full; s++) shortage[s] -= room[s];
  for (let j = 0; j < k; j++) {
    for (let s = 0; s < full; s++) if (!((s >> j) & 1)) shortage[s] = Math.max(shortage[s], shortage[s | (1 << j)]);
  }
  return questions.map(([m, t]) => Math.max(shortage[0], shortage[m] + t));
}

const [k, g] = data;
const c = data.slice(3, 3 + k);
const groups = [];
const questions = [];
const end = 3 + k + 2 * g;
for (let i = 3 + k; i < end; i += 2) groups.push([data[i], data[i + 1]]);
for (let i = end; i + 1 < data.length; i += 2) questions.push([data[i], data[i + 1]]);
console.log(sentBack(c, groups, questions).join("\n"));
