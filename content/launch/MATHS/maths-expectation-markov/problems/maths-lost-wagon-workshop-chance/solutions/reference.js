const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[i] is the type of junction i, parent[i] its parent (i = 2..n). Return n values mod 998244353.
function workshopChance(n, t, parent) {
  const M = 998244353;
  const mul = (x, y) => ((x * (y >>> 16)) % M * 65536 + x * (y & 65535)) % M;
  const degree = new Array(n + 1).fill(0), topA = new Array(n + 1).fill(0), topB = new Array(n + 1).fill(0);
  const a = new Array(n + 1).fill(0), b = new Array(n + 1).fill(0), value = new Array(n + 1).fill(0);
  for (let v = 2; v <= n; v++) {
    degree[v]++;
    degree[parent[v]]++;
  }
  for (let v = n; v >= 1; v--) {
    if (t[v]) {
      a[v] = t[v] === 1 ? 1 : 0;
    } else {
      let base = ((degree[v] - topB[v]) % M + M) % M, e = M - 2, inverse = 1;
      while (e > 0) {
        if (e % 2 === 1) inverse = mul(inverse, base);
        base = mul(base, base);
        e = Math.floor(e / 2);
      }
      a[v] = mul(topA[v] % M, inverse);
      b[v] = inverse;
    }
    const p = parent[v];
    topA[p] += a[v];
    topB[p] += b[v];
  }
  value[1] = a[1];
  for (let v = 2; v <= n; v++) value[v] = (a[v] + mul(b[v], value[parent[v]])) % M;
  return value.slice(1);
}

const n = data[0];
const t = [0, ...data.slice(1, n + 1)];
const parent = [0, 0, ...data.slice(n + 1)];
console.log(workshopChance(n, t, parent).join(" "));
