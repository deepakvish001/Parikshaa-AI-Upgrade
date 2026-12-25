const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rules: list of [u, v, w]. given: list of [x, "A" or "B"]. Return the number or -1.
function fewestA(n, rules, given) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of rules) {
    near[u].push([v, w]);
    near[v].push([u, w]);
  }
  const fixed = new Int32Array(n + 1).fill(-1);
  for (const [x, s] of given) fixed[x] = s === "A" ? 0 : 1;
  const side = new Int32Array(n + 1).fill(-1);
  let total = 0;
  for (let start = 1; start <= n; start++) {
    if (side[start] >= 0) continue;
    side[start] = 0;
    const group = [start];
    const size = [0, 0];
    const flip = [false, false];
    for (let head = 0; head < group.length; head++) {
      const u = group[head];
      size[side[u]]++;
      if (fixed[u] >= 0) flip[side[u] ^ fixed[u]] = true;
      for (const [v, w] of near[u]) {
        if (side[v] < 0) {
          side[v] = side[u] ^ w;
          group.push(v);
        } else if (side[v] !== (side[u] ^ w)) {
          return -1;
        }
      }
    }
    if (flip[0] && flip[1]) return -1;
    total += flip[0] ? size[0] : flip[1] ? size[1] : Math.min(size[0], size[1]);
  }
  return total;
}

const n = Number(data[0]), m = Number(data[1]), k = Number(data[2]);
const rules = [];
for (let i = 0; i < m; i++) rules.push([Number(data[3 + 3 * i]), Number(data[4 + 3 * i]), Number(data[5 + 3 * i])]);
const given = [];
for (let i = 0; i < k; i++) given.push([Number(data[3 + 3 * m + 2 * i]), data[4 + 3 * m + 2 * i]]);
console.log(fewestA(n, rules, given));
