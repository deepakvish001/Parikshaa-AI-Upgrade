const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// k is a BigInt; player b[j] may follow a[j]. Return the k-th chain from 1 to n, or [] if there is none.
function kthChain(n, k, a, b) {
  const out = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < a.length; i++) out[a[i]].push(b[i]);
  const ways = new Array(n + 1).fill(0n);
  ways[n] = 1n;
  for (let u = n - 1; u >= 1; u--) {
    out[u].sort((x, y) => x - y);
    for (const v of out[u]) {
      const sum = ways[u] + ways[v];
      ways[u] = sum < k ? sum : k;
    }
  }
  if (ways[1] < k) return [];
  const chain = [1];
  while (chain[chain.length - 1] !== n) {
    for (const v of out[chain[chain.length - 1]]) {
      if (k <= ways[v]) {
        chain.push(v);
        break;
      }
      k -= ways[v];
    }
  }
  return chain;
}

const n = Number(words[0]);
const m = Number(words[1]);
const k = BigInt(words[2]);
const a = [];
const b = [];
for (let i = 0; i < m; i++) {
  a.push(Number(words[3 + 2 * i]));
  b.push(Number(words[4 + 2 * i]));
}
const chain = kthChain(n, k, a, b);
console.log(chain.length ? chain.join(" ") : "-1");
