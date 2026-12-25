const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// calls[i] = [pole, pay] in order. Return the largest earning.
function bestEarnings(n, u, d, calls) {
  const size = 100000;
  const low = new Array(size + 1).fill(-Infinity);
  const high = new Array(size + 1).fill(-Infinity);
  let answer = 0;
  for (const [x, w] of calls) {
    let a = -Infinity, b = -Infinity;
    for (let j = x; j; j &= j - 1) a = Math.max(a, low[j]);
    for (let j = size + 1 - x; j; j &= j - 1) b = Math.max(b, high[j]);
    const value = w + Math.max(0, a - u * x, b + d * x);
    answer = Math.max(answer, value);
    for (let j = x; j <= size; j += j & -j) low[j] = Math.max(low[j], value + u * x);
    for (let j = size + 1 - x; j <= size; j += j & -j) high[j] = Math.max(high[j], value - d * x);
  }
  return answer;
}

const n = data[0];
const calls = [];
for (let i = 0; i < n; i++) calls.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(bestEarnings(n, data[1], data[2], calls));
