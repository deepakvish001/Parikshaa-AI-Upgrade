const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function sumBestTags(s, k) {
  const mod = 1000000007, tenth = 700000005;
  const mul = (a, b) => ((a * (b >>> 16)) % mod * 65536 + a * (b & 65535)) % mod;
  const n = s.length;
  const digit = Array.from(s, Number);
  const power = new Array(n + 1).fill(1), suffix = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) power[i] = (power[i - 1] * 10) % mod;
  for (let i = n - 1; i >= 0; i--) suffix[i] = (mul(digit[i], power[n - 1 - i]) + suffix[i + 1]) % mod;
  const start = n - k;
  let tail = start + 1, head = n, end = n + 1;
  const run = new Int32Array(2 * n + 2);
  run[head] = digit[start];
  let value = digit[start], total = 0;
  for (let i = start; i >= 0; i--) {
    const d = digit[i];
    if (i < start && d >= run[head]) {
      value = (value + mul(d, power[end - head])) % mod;
      run[--head] = d;
      value = mul((value - run[--end] + mod) % mod, tenth);
    }
    while (tail < n && digit[tail] <= run[end - 1]) {
      run[end++] = digit[tail];
      value = (value * 10 + digit[tail]) % mod;
      tail++;
    }
    total = (total + mul(value, power[n - tail]) + suffix[tail]) % mod;
  }
  return total;
}

console.log(String(sumBestTags(data[2], Number(data[1]))));
