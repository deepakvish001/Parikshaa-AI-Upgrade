const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Sums stay below 2 * 10^10, far under 2^53, so a Number is exact here.
const n = Number(data[0]);
const cap = Number(data[1]);
const need = Number(data[2]);
const s = data.slice(3, 3 + n).map(Number);
const f = data.slice(3 + n, 3 + 2 * n).map(Number);

function countSets(i, size, fun) {
  // Prune: sizes are positive, so a set that is already too big only gets bigger.
  if (size > cap) return 0;
  // Base case: every episode has been decided.
  if (i === n) return fun >= need ? 1 : 0;
  // Pick episode i, then skip it.
  return countSets(i + 1, size + s[i], fun + f[i]) + countSets(i + 1, size, fun);
}

process.stdout.write(String(countSets(0, 0, 0)) + "\n");
