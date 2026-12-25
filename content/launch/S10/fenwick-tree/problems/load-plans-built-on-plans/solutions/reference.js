const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// changes[k-1] = [p, h, x] makes plan k. asks[j] = [v, l, r]. Return the answers.
function planTotals(n, load, changes, asks) {
  const m = changes.length;
  const children = Array.from({ length: m + 1 }, () => []);
  const questions = Array.from({ length: m + 1 }, () => []);
  for (let k = 1; k <= m; k++) children[changes[k - 1][0]].push(k);
  asks.forEach((a, j) => questions[a[0]].push(j));
  const value = [0, ...load];
  const old = new Array(m + 1).fill(0);
  const tree = new Array(n + 1).fill(0);
  const answer = new Array(asks.length).fill(0);
  const add = (i, delta) => {
    for (; i <= n; i += i & -i) tree[i] += delta;
  };
  const prefix = (i) => {
    let total = 0;
    for (; i; i &= i - 1) total += tree[i];
    return total;
  };
  for (let i = 1; i <= n; i++) add(i, value[i]);
  const stack = [0];
  while (stack.length) {
    let k = stack.pop();
    if (k >= 0) {
      if (k) {
        const [, h, x] = changes[k - 1];
        old[k] = value[h];
        add(h, x - value[h]);
        value[h] = x;
        stack.push(~k);
      }
      for (const j of questions[k]) answer[j] = prefix(asks[j][2]) - prefix(asks[j][1] - 1);
      for (const c of children[k]) stack.push(c);
    } else {
      k = ~k;
      const h = changes[k - 1][1];
      add(h, old[k] - value[h]);
      value[h] = old[k];
    }
  }
  return answer;
}

const [n, m, q] = data;
const triples = (from, count) => Array.from({ length: count }, (_, k) => data.slice(from + 3 * k, from + 3 * k + 3));
console.log(planTotals(n, data.slice(3, 3 + n), triples(3 + n, m), triples(3 + n + 3 * m, q)).join(" "));
