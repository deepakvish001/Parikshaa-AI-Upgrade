const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w and v are 0-based lists of the n hours. Return the largest total pay.
function bestEarnings(n, E, B, w, v) {
  const P = new Array(n + 1).fill(0), f0 = new Array(n + 2).fill(0), f1 = new Array(n + 2).fill(0);
  for (let i = 0; i < n; i++) P[i + 1] = P[i] + w[i];
  const make = () => ({ q: [], head: 0 });
  const add = (d, f, j) => {
    while (d.q.length > d.head && f[d.q[d.q.length - 1]] >= f[j]) d.q.pop();
    d.q.push(j);
  };
  const least = (d, f, i, limit) => {
    while (P[i - 1] - P[d.q[d.head]] > limit) d.head++;
    return f[d.q[d.head]];
  };
  const plain = make(), kept = make(), drink = make();
  let total = 0;
  for (const x of v) total += x;
  for (let i = 1; i <= n + 1; i++) {
    add(plain, f0, i - 1);
    add(kept, f1, i - 1);
    add(drink, f0, i - 1);
    const here = i <= n ? v[i - 1] : 0;
    f0[i] = here + least(plain, f0, i, E);
    f1[i] = here + Math.min(least(kept, f1, i, E), least(drink, f0, i, B));
  }
  return total - f1[n + 1];
}

const n = data[0], E = data[1], B = data[2];
console.log(String(bestEarnings(n, E, B, data.slice(3, 3 + n), data.slice(3 + n, 3 + 2 * n))));
