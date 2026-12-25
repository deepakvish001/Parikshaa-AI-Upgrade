const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[1..n]; par[i] is the older neighbour of village i >= 2. Return [roads, routes].
function seesawDrive(n, h, par) {
  const length = [new Int32Array(n + 1), new Int32Array(n + 1)];
  const count = [new Array(n + 1).fill(1), new Array(n + 1).fill(1)];
  let best = 0;
  let ways = 0;
  for (let c = n; c >= 2; c--) {
    const p = par[c];
    if (h[c] === h[p]) continue;
    const side = h[c] > h[p] ? 1 : 0;
    const arm = 1 + length[1 - side][c];
    const num = count[1 - side][c];
    const have = length[side][p];
    const old = count[side][p];
    const total = have + arm;
    if (total > best) {
      best = total;
      ways = old * num;
    } else if (total === best) {
      ways += old * num;
    }
    if (arm > have) {
      length[side][p] = arm;
      count[side][p] = num;
    } else if (arm === have) {
      count[side][p] = old + num;
    }
  }
  return best === 0 ? [0, n] : [best, ways];
}

const n = data[0];
const h = [0, ...data.slice(1, n + 1)];
const par = [0, 0, ...data.slice(n + 1)];
console.log(seesawDrive(n, h, par).join(" "));
