const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countRecords(n, parent) {
  const mod = 1000000007;
  const mul = (a, b) => (((a * (b >>> 16)) % mod) * 65536 + a * (b & 65535)) % mod;
  const inverse = [0, 1];
  for (let i = 2; i <= n; i++) inverse.push(mul(mod - Math.floor(mod / i), inverse[mod % i]));
  const below = Array.from({ length: n + 1 }, () => []);
  const known = new Map();
  let ways = 1;
  for (let v = n; v >= 1; v--) {
    const kids = below[v].sort((a, b) => a - b);
    let run = 0;
    for (let i = 0; i < kids.length; i++) {
      run = i && kids[i] === kids[i - 1] ? run + 1 : 1;
      ways = mul(mul(ways, i + 1), inverse[run]);
    }
    const key = kids.join(",");
    if (!known.has(key)) known.set(key, known.size);
    if (v > 1) below[parent[v]].push(known.get(key));
  }
  return ways;
}

const n = data[0];
const parent = [0, 0, ...data.slice(1)];
console.log(countRecords(n, parent));
