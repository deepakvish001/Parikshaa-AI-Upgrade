const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(BigInt);

function nightTotals(D, A, fixed) {
  const M = 998244353;
  const mul = (x, y) => {
    const quotient = Math.floor((x * y) / M);
    let r = (Math.imul(x, y) - Math.imul(quotient, M)) | 0;
    if (r < 0) r += M;
    if (r >= M) r -= M;
    return r;
  };
  const multiply = (x, y) =>
    x.map((row) => y[0].map((_, j) => row.reduce((sum, v, k) => (sum + mul(v, y[k][j])) % M, 0)));
  const add = (x, y) => x.map((row, i) => row.map((v, j) => (v + y[i][j]) % M));
  const S = 2 * A + 1;
  const kind = (j) => (j === 0 ? 0 : j <= A ? 1 : 2);
  const step = [];
  for (let i = 0; i < S; i++) {
    step.push(new Array(S).fill(0));
    step[i][0] = 1;
  }
  step[0][1] = step[0][A + 1] = 1;
  for (let k = 1; k < A; k++) step[k][k + 1] = step[k][A + k + 1] = step[A + k][A + k + 1] = 1;
  const blocks = [[step, step.map((row) => row.map((v, j) => (kind(j) === 2 ? v : 0)))]];
  for (let bit = 1; bit < 60; bit++) {
    const [P, Q] = blocks[bit - 1];
    blocks.push([multiply(P, P), add(multiply(P, Q), multiply(Q, P))]);
  }
  let count = [new Array(S).fill(0)];
  let total = [new Array(S).fill(0)];
  count[0][0] = 1;
  const jump = (days) => {
    for (let bit = 0; bit < 60; bit++)
      if ((days >> BigInt(bit)) & 1n) {
        total = add(multiply(total, blocks[bit][0]), multiply(count, blocks[bit][1]));
        count = multiply(count, blocks[bit][0]);
      }
  };
  fixed.sort((u, v) => (u[0] < v[0] ? -1 : 1));
  let at = 0n;
  for (const [day, wanted] of fixed) {
    jump(day - 1n - at);
    count = multiply(count, step);
    total = multiply(total, step);
    count = [count[0].map((v, j) => (kind(j) === wanted ? v : 0))];
    total = [total[0].map((v, j) => (kind(j) === wanted ? v : 0))];
    if (wanted === 2) total = add(total, count);
    at = day;
  }
  jump(D - at);
  const sum = (row) => row.reduce((a, b) => (a + b) % M, 0);
  return [sum(count[0]), sum(total[0])];
}

const fixed = [];
for (let i = 0; i < Number(data[2]); i++) fixed.push([data[3 + 2 * i], Number(data[4 + 2 * i])]);
console.log(nightTotals(data[0], Number(data[1]), fixed).join(" "));
