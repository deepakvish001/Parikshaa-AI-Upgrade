const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function longestWet(n, k, parent, len) {
  const best = new Array(n + 1).fill(0);
  const chains = [];
  for (let i = n; i > 1; i--) {
    const p = parent[i];
    let reach = best[i] + len[i];
    if (reach > best[p]) {
      const old = best[p];
      best[p] = reach;
      reach = old;
    }
    if (reach) chains.push(reach);
  }
  chains.push(best[1]);
  chains.sort((a, b) => b - a);
  let total = 0;
  for (let i = 0; i < k && i < chains.length; i++) total += chains[i];
  return total;
}

const n = data[0];
const k = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const len = [0, 0, ...data.slice(n + 1, 2 * n)];
console.log(longestWet(n, k, parent, len));
