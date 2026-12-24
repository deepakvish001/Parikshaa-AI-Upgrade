const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], km[i], mud[i] describe the road of village i = 2..n. Values stay below 2^53.
function longestRoute(n, parent, km, mud) {
  const anyFirst = new Array(n + 1).fill(0);
  const tarFirst = new Array(n + 1).fill(0);
  let best = 0;
  for (let i = n; i >= 2; i--) {
    const p = parent[i];
    const branch = km[i] + (mud[i] ? tarFirst[i] : anyFirst[i]);
    const partner = mud[i] ? tarFirst[p] : anyFirst[p];
    best = Math.max(best, branch + partner);
    anyFirst[p] = Math.max(anyFirst[p], branch);
    if (!mud[i]) tarFirst[p] = Math.max(tarFirst[p], branch);
  }
  return best;
}

const n = data[0];
const parent = [0, 0];
const km = [0, 0];
const mud = [0, 0];
for (let i = 2; i <= n; i++) {
  parent.push(data[3 * i - 5]);
  km.push(data[3 * i - 4]);
  mud.push(data[3 * i - 3]);
}
console.log(longestRoute(n, parent, km, mud));
