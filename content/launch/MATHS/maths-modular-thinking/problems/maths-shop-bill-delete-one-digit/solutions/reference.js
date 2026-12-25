const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return [smallest remainder, position from 1].
function bestDelete(s, k) {
  const n = s.length;
  const suf = new Array(n + 1).fill(0);
  const power = new Array(n + 1).fill(1 % k);
  for (let i = n - 1; i >= 0; i--) {
    const length = n - 1 - i;
    suf[i] = (Number(s[i]) * power[length] + suf[i + 1]) % k;
    power[length + 1] = (power[length] * 10) % k;
  }
  let best = k, where = 0, pre = 0;
  for (let i = 0; i < n; i++) {
    const value = (pre * power[n - 1 - i] + suf[i + 1]) % k;
    if (value < best) {
      best = value;
      where = i + 1;
    }
    pre = (pre * 10 + Number(s[i])) % k;
  }
  return [best, where];
}

console.log(bestDelete(data[0], Number(data[1])).join(" "));
