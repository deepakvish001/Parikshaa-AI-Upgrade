const MOD = 998244353;
// a * b % MOD without BigInt: the quotient from doubles, the remainder from the low 32 bits.
function mul(a, b) {
  const q = Math.floor((a * b) / MOD);
  let r = (Math.imul(a, b) - Math.imul(q, MOD)) | 0;
  if (r < 0) r += MOD;
  if (r >= MOD) r -= MOD;
  return r;
}

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2 === 1) r = mul(r, b);
  return r;
}

const minus = (a, b) => (a >= b ? a - b : a - b + MOD);

// up[i], down[i] are the weights at mark i, for i = 1..n-1. Return the answers for s = d..n-1.
function minutesUntilAlarm(n, d, up, down) {
  const fair = [0, 1];
  const clock = [0, 0];
  let step = 1;
  let fall = 0;
  for (let i = 1; i < n; i++) {
    const ratio = mul(down[i], power(up[i], MOD - 2));
    step = mul(step, ratio);
    fall = minus(mul(ratio, minus(fall, 1)), 1);
    fair.push((fair[i] + step) % MOD);
    clock.push((clock[i] + fall) % MOD);
  }
  const answer = new Array(n + 1).fill(0);
  for (let m = n - 1; m >= d; m--) {
    const low = m - d;
    const top = mul(minus(fair[m], fair[low]), power(minus(fair[m + 1], fair[low]), MOD - 2));
    const time = minus(minus(clock[m], mul(top, clock[m + 1])), mul(minus(1, top), clock[low]));
    answer[m] = (time + mul(top, answer[m + 1])) % MOD;
  }
  return answer.slice(d, n);
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const [n, d] = data;
const up = [0];
const down = [0];
for (let i = 1; i < n; i++) {
  up.push(data[2 * i]);
  down.push(data[2 * i + 1]);
}
console.log(minutesUntilAlarm(n, d, up, down).join(" "));
