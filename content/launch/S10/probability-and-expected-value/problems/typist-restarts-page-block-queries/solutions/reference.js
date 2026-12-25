const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 998244353;
const mul = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;

function power(b, e) {
  let r = 1;
  for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2 === 1) r = mul(r, b);
  return r;
}

function typingTimes(t, a, jobs) {
  const n = t.length;
  const inverse = [0];
  for (let x = 1; x <= 100; x++) inverse.push(mul(100, power(x, M - 2)));
  const percent = power(100, M - 2);
  const grow = new Array(n + 1).fill(1);
  const total = new Array(n + 1).fill(0);
  let shrink = 1;
  for (let i = 0; i < n; i++) {
    total[i + 1] = (total[i] + mul(t[i], shrink)) % M;
    grow[i + 1] = mul(grow[i], inverse[a[i]]);
    shrink = mul(mul(shrink, a[i]), percent);
  }
  return jobs.map(([l, r]) => mul(grow[r], (total[r] - total[l - 1] + M) % M));
}

const n = data[0];
const jobs = [];
for (let j = 2 + 2 * n; j + 1 < data.length; j += 2) jobs.push([data[j], data[j + 1]]);
console.log(typingTimes(data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), jobs).join("\n"));
