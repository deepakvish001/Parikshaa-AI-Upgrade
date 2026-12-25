const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 998244353;
const mul = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;

function biggestPrize(wheels) {
  const events = [];
  wheels.forEach((wheel, w) => wheel.forEach((x) => events.push([x, w])));
  events.sort((p, q) => p[0] - q[0]);
  const top = events.length;
  const inv = new Array(top + 1).fill(1);
  for (let i = 2; i <= top; i++) inv[i] = mul(M - Math.floor(M / i), inv[M % i]);
  const seen = new Int32Array(wheels.length);
  let empty = wheels.length;
  let product = 1;
  let before = 0;
  let answer = 0;
  for (const [v, w] of events) {
    if (seen[w] === 0) {
      empty--;
      product = mul(product, inv[wheels[w].length]);
    } else {
      product = mul(mul(product, seen[w] + 1), inv[seen[w]]);
    }
    seen[w]++;
    const chance = empty === 0 ? product : 0;
    answer = (answer + mul(v, (chance - before + M) % M)) % M;
    before = chance;
  }
  return answer;
}

let at = 1;
const wheels = [];
for (let w = 0; w < data[0]; w++) {
  wheels.push(data.slice(at + 1, at + 1 + data[at]));
  at += 1 + data[at];
}
console.log(biggestPrize(wheels));
