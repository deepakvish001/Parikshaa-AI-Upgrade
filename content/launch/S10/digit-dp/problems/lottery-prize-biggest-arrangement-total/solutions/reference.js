const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n is N as a string. Return the sum of all prizes modulo 1000000007.
function prizeFund(n) {
  const mod = 1000000007;
  const width = n.length;
  const power = [1];
  const ones = [0];
  for (let i = 1; i <= width; i++) {
    power.push((power[i - 1] * 10) % mod);
    ones.push((ones[i - 1] * 10 + 1) % mod);
  }
  const weight = ones.map((v, c) => (BigInt(v) * BigInt(power[width - c])) % BigInt(mod));
  let total = 0n;
  for (let t = 1; t <= 9; t++) {
    const loose = new Array(width + 2).fill(0);
    let tight = 0;
    for (let i = 0; i < width; i++) {
      const b = n.charCodeAt(i) - 48;
      for (let c = i + 1; c >= 0; c--) loose[c] = (loose[c] * t + (c > 0 ? loose[c - 1] : 0) * (10 - t)) % mod;
      loose[tight] += Math.min(b, t);
      loose[tight + 1] += Math.max(0, b - t);
      if (b >= t) tight++;
    }
    loose[tight] += 1;
    for (let c = 0; c <= width; c++) total = (total + BigInt(loose[c]) * weight[c]) % BigInt(mod);
  }
  return Number(total);
}

console.log(String(prizeFund(data[0])));
