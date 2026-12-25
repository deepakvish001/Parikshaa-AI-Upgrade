const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest (P + sum of a) * (Q + sum of b) over k chosen puzzles. It stays below 2^53.
function smallestProduct(n, k, P, Q, a, b) {
  const keys = new Float64Array(n);
  const lowest = (x, y) => {
    for (let i = 0; i < n; i++) keys[i] = (x * a[i] + y * b[i]) * n + i;
    keys.sort();
    const kit = [P, Q];
    for (let j = 0; j < k; j++) {
      const i = keys[j] % n;
      kit[0] += a[i];
      kit[1] += b[i];
    }
    return kit;
  };
  const big = 3e7;
  const light = lowest(big, 1), cheap = lowest(1, big);
  let best = Math.min(light[0] * light[1], cheap[0] * cheap[1]);
  const todo = [[light, cheap]];
  while (todo.length) {
    const [s, t] = todo.pop();
    const x = s[1] - t[1], y = t[0] - s[0];
    const c = lowest(x, y);
    best = Math.min(best, c[0] * c[1]);
    if (x * c[0] + y * c[1] < x * s[0] + y * s[1]) todo.push([c, t], [s, c]);
  }
  return best;
}

const [n, k, P, Q] = data;
console.log(smallestProduct(n, k, P, Q, data.slice(4, 4 + n), data.slice(4 + n)));
