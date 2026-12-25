const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const M = 998244353;
const mul = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;
function power(b, e) {
  let r = 1;
  for (; e > 0; e >>= 1, b = mul(b, b)) if (e & 1) r = mul(r, b);
  return r;
}
// p[0] is unused. An operation is [1, i, x] or [2, l, s, r]. Return one value for every type 2.
function letterChances(p, ops) {
  const n = p.length - 1;
  const ratio = [0];
  for (let x = 1; x < 100; x++) ratio.push(mul(100 - x, power(x, M - 2)));
  let size = 1;
  while (size < n) size *= 2;
  const product = new Array(2 * size).fill(1);
  const total = new Array(2 * size).fill(0);
  const pull = (k) => {
    product[k] = mul(product[2 * k], product[2 * k + 1]);
    total[k] = (total[2 * k] + mul(product[2 * k], total[2 * k + 1])) % M;
  };
  for (let i = 1; i <= n; i++) product[size + i - 1] = total[size + i - 1] = ratio[p[i]];
  for (let k = size - 1; k > 0; k--) pull(k);
  const stretch = (a, b) => {
    let leftP = 1, leftS = 0, rightP = 1, rightS = 0;
    for (let lo = size + a - 1, hi = size + b; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) {
        leftS = (leftS + mul(leftP, total[lo])) % M;
        leftP = mul(leftP, product[lo]);
        lo++;
      }
      if (hi & 1) {
        hi--;
        rightS = (total[hi] + mul(product[hi], rightS)) % M;
        rightP = mul(product[hi], rightP);
      }
    }
    return (leftS + mul(leftP, rightS)) % M;
  };
  const out = [];
  for (const op of ops) {
    if (op[0] === 1) {
      let k = size + op[1] - 1;
      product[k] = total[k] = ratio[op[2]];
      for (k >>= 1; k > 0; k >>= 1) pull(k);
    } else {
      const top = (1 + stretch(op[1] + 1, op[2] - 1)) % M;
      const bottom = (1 + stretch(op[1] + 1, op[3] - 1)) % M;
      out.push(mul(top, power(bottom, M - 2)));
    }
  }
  return out;
}

const n = data[0], q = data[1];
const p = [0, ...data.slice(2, 2 + n)];
const ops = [];
for (let i = 0, at = 2 + n; i < q; i++) {
  const len = data[at] === 1 ? 3 : 4;
  ops.push(data.slice(at, at + len));
  at += len;
}
console.log(letterChances(p, ops).join("\n"));
