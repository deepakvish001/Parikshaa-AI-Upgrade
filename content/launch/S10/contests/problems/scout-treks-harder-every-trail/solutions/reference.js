const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each trail is [a, b, w].
function countTreks(n, trails) {
  const order = trails.slice().sort((x, y) => y[2] - x[2]);
  const words = (n >> 5) + 1;
  const reach = new Uint32Array((n + 1) * words);
  const old = new Array(n + 1);
  const mark = new Int32Array(n + 1);
  let i = 0;
  let round = 0;
  while (i < order.length) {
    let j = i;
    while (j < order.length && order[j][2] === order[i][2]) j++;
    round++;
    for (let k = i; k < j; k++) {
      for (let side = 0; side < 2; side++) {
        const camp = order[k][side];
        if (mark[camp] === round) continue;
        mark[camp] = round;
        if (!old[camp]) old[camp] = new Uint32Array(words);
        old[camp].set(reach.subarray(camp * words, (camp + 1) * words));
      }
    }
    for (let k = i; k < j; k++) {
      const a = order[k][0];
      const b = order[k][1];
      const fromA = old[a];
      const fromB = old[b];
      for (let s = 0; s < words; s++) {
        reach[a * words + s] |= fromB[s];
        reach[b * words + s] |= fromA[s];
      }
      reach[a * words + (b >> 5)] |= 1 << (b & 31);
      reach[b * words + (a >> 5)] |= 1 << (a & 31);
    }
    i = j;
  }
  let total = 0;
  for (let at = words; at < reach.length; at++) {
    let v = reach[at];
    v -= (v >>> 1) & 0x55555555;
    v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
    total += Math.imul((v + (v >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24;
  }
  for (let camp = 1; camp <= n; camp++) if ((reach[camp * words + (camp >> 5)] >>> (camp & 31)) & 1) total--;
  return total;
}

const n = data[0];
const m = data[1];
const trails = [];
for (let i = 0; i < m; i++) trails.push([data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]]);
console.log(countTreks(n, trails));
