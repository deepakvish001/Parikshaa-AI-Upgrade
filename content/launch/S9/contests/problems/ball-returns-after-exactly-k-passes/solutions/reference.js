const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the player that player i passes to; p[0] is not used.
function fewestSwaps(n, k, p) {
  const seen = new Uint8Array(n + 1);
  const lengths = [];
  for (let start = 1; start <= n; start++) {
    let len = 0;
    for (let at = start; !seen[at]; at = p[at]) {
      seen[at] = 1;
      len++;
    }
    if (len) lengths.push(len);
  }
  const first = lengths[0];
  if (first >= k) return first === k ? 0 : 1;
  const need = k - first;
  const others = lengths.slice(1).sort((a, b) => b - a);
  let least = 0;
  for (let have = 0; have < need; least++) have += others[least];
  const fewest = new Int32Array(need + 1).fill(n + 1);
  fewest[0] = 0;
  for (let i = 0, j = 0; i < others.length; i = j) {
    while (j < others.length && others[j] === others[i]) j++;
    for (let left = j - i, take = 1; left > 0; take *= 2) {
      const t = Math.min(take, left);
      const w = others[i] * t; // t equal circles as one bundle
      left -= t;
      for (let s = need; s >= w; s--) fewest[s] = Math.min(fewest[s], fewest[s - w] + t);
    }
  }
  return fewest[need] === least ? least : least + 1;
}

console.log(fewestSwaps(data[0], data[1], [0, ...data.slice(2)]));
