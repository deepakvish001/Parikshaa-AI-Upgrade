const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function digitSum(x) {
  let s = 0;
  for (const c of String(x)) s += Number(c);
  return s;
}

// n is a BigInt. Return (as a BigInt) how many s in 1..n start a book whose digit total is divisible by m.
function luckyBooks(n, k, m) {
  const mod = (x) => ((x % m) + m) % m;
  const low = [], extra = [];
  let window = 0;
  for (let i = 0; i < k; i++) window += digitSum(i % 1000);
  for (let l = 0; l < 1000; l++) {
    low.push(window);
    extra.push(Math.max(0, l + k - 1000));
    window += digitSum((l + k) % 1000) - digitSum(l);
  }
  const f = [new Array(m).fill(0)];
  f[0][0] = 1;
  for (let len = 0; len < 15; len++) {
    const row = new Array(m).fill(0);
    for (let d = 0; d < 10; d++)
      for (let r = 0; r < m; r++) row[(r + d) % m] += f[len][r];
    f.push(row);
  }
  const high = Number(n / 1000n), last = Number(n % 1000n);
  let total = 0n;
  for (let t = 0, p = 1; p - 1 < high; t++, p *= 10) {
    const full = Math.floor(high / (10 * p)), rem = high % (10 * p);
    const base = new Array(m).fill(0), cnt = new Array(m).fill(0), hist = new Array(m).fill(0);
    const text = String(full);
    let prefix = 0;
    for (let i = 0; i < text.length; i++) {
      const row = f[text.length - 1 - i];
      for (let v = 0; v < Number(text[i]); v++)
        for (let r = 0; r < m; r++) base[(r + prefix + v) % m] += row[r];
      prefix += Number(text[i]);
    }
    const own = digitSum(full);
    for (let d = 0; d < 9; d++) {
      const shift = d + 9 * t;
      for (let r = 0; r < m; r++) cnt[(r + shift) % m] += base[r];
      if (d * p + p - 1 < rem) cnt[(own + shift) % m] += 1;
    }
    const step = 1 - 9 * t;
    for (let l = 0; l < 1000; l++) hist[mod(low[l] + extra[l] * step)]++;
    for (let r = 0; r < m; r++) total += BigInt(cnt[r]) * BigInt(hist[mod(-k * r)]);
  }
  const now = digitSum(high), after = digitSum(high + 1);
  for (let l = 0; l <= last; l++)
    if (mod(k * now + low[l] + extra[l] * (after - now)) === 0) total++;
  if (low[0] % m === 0) total--;
  return total;
}

console.log(luckyBooks(BigInt(data[0]), Number(data[1]), Number(data[2])).toString());
