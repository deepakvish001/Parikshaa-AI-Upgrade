const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// s[1..n] are the strengths, road[i] < i is joined to i for i = 2..n. Return the least loss.
function leastLoss(n, engines, s, road) {
  const zero = new Array(engines + 1).fill(0);
  const join = (x, y) =>
    zero.map((_, k) => {
      let best = Infinity;
      for (let i = 0; i <= k; i++) best = Math.min(best, x[i] + y[k - i]);
      return best;
    });
  const order = [];
  for (let i = 2; i <= n; i++) order.push(i);
  order.sort((x, y) => s[x] - s[y]);
  const kids = Array.from({ length: n + 1 }, () => []);
  for (const i of order) kids[road[i]].push(i);
  const first = new Array(n + 1);
  const either = new Array(n + 1);
  let after = zero;
  for (let v = n; v >= 1; v--) {
    const above = v > 1 ? s[road[v]] : 0;
    const list = kids[v];
    const right = new Array(list.length + 1);
    right[list.length] = zero;
    for (let i = list.length - 1; i >= 0; i--) right[i] = join(right[i + 1], first[list[i]]);
    let left = zero;
    after = right[0].slice();
    const up = after.map((x) => x + above);
    list.forEach((c, i) => {
      left = join(left, either[c]);
      const both = join(left, right[i + 1]);
      for (let k = 0; k <= engines; k++) {
        after[k] = Math.min(after[k], both[k] + s[c]);
        up[k] = Math.min(up[k], both[k] + Math.max(s[c], above));
      }
    });
    for (let k = 0; k <= engines; k++) {
      const free = k > 0 ? left[k - 1] : Infinity;
      after[k] = Math.min(free, after[k] + s[v]);
      up[k] = Math.min(free, up[k] + s[v]);
    }
    first[v] = up;
    either[v] = up.map((x, k) => Math.min(x, after[k]));
  }
  return after[engines];
}

const [n, engines] = data;
const s = [0, ...data.slice(2, 2 + n)];
const road = [0, 0, ...data.slice(2 + n)];
console.log(String(leastLoss(n, engines, s, road)));
