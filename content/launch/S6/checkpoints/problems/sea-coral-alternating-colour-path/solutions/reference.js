const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// bud i has colour[i - 1]; parent[i] is the parent of bud i.
function longestSwim(n, colour, parent) {
  const down = new Int32Array(n + 1).fill(1);
  let best = 1;
  for (let i = n; i > 1; i--) {
    const p = parent[i];
    if (colour[i - 1] !== colour[p - 1]) {
      best = Math.max(best, down[p] + down[i]);
      down[p] = Math.max(down[p], down[i] + 1);
    }
  }
  return best;
}

const n = Number(data[0]);
const parent = [0, 0, ...data.slice(2).map(Number)];
console.log(longestSwim(n, data[1], parent));
