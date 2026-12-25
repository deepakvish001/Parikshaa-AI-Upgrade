const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function commonDivisor(a, b) {
  while (b) [a, b] = [b, a % b];
  return Math.abs(a);
}
// passages: [u, v] pairs. questions: [t, p, r] triples. Return a string of '0' and '1'.
function canArrive(n, passages, questions) {
  const out = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of passages) out[u].push(v);
  const depth = new Int32Array(n + 1).fill(-1);
  depth[1] = 0;
  const order = [1];
  let g = 0;
  for (let head = 0; head < order.length; head++) {
    const u = order[head];
    for (const v of out[u]) {
      if (depth[v] < 0) {
        depth[v] = depth[u] + 1;
        order.push(v);
      } else {
        g = commonDivisor(g, depth[u] + 1 - depth[v]);
      }
    }
  }
  return questions.map(([t, p, r]) => ((r - depth[t]) % commonDivisor(g, p) === 0 ? "1" : "0")).join("");
}

const [n, m, q] = data;
const passages = [];
for (let i = 0; i < m; i++) passages.push([data[3 + 2 * i], data[4 + 2 * i]]);
const questions = [];
for (let i = 0; i < q; i++) questions.push(data.slice(3 + 2 * m + 3 * i, 6 + 2 * m + 3 * i));
console.log(canArrive(n, passages, questions));
