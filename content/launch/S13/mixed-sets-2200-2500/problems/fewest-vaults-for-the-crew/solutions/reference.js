const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return [vaults, ways], or null if it is impossible.
function fewestVaults(n, K, G, c, h, reads) {
  const full = 1 << K;
  const masks = reads.map((text) => parseInt([...text].reverse().join(""), 2));
  const use = new Int32Array(full); // use[X]: hands that find work if only X counts and never runs empty
  for (let j = 1; j <= 3; j++) {
    // met[t][A]: explorers with at least j hands and t matches so far; they need j matches
    const met = Array.from({ length: j }, () => new Int32Array(full));
    let crew = 0;
    for (let i = 0; i < n; i++) {
      if (h[i] < j) continue;
      met[0][masks[i]]++;
      crew++;
    }
    for (let b = 0; b < K; b++) {
      for (let X = 0; X < full; X++) {
        if ((X >> b) & 1) continue;
        const Y = X | (1 << b);
        for (let t = j - 1; t >= 0; t--) {
          const cannot = met[t][X], can = met[t][Y];
          met[t][X] = cannot + can;
          met[t][Y] = cannot + (t ? met[t - 1][Y] : 0);
        }
      }
    }
    for (let X = 0; X < full; X++) {
      use[X] += crew;
      for (let t = 0; t < j; t++) use[X] -= met[t][X];
    }
  }
  const stock = new Int32Array(full), best = new Int32Array(full), size = new Int32Array(full);
  for (let X = 0; X < full; X++) {
    for (let b = 0; b < K; b++) {
      if ((X >> b) & 1) {
        stock[X] += c[b];
        size[X]++;
      }
    }
    best[X] = use[X] - stock[X];
  }
  for (let b = 0; b < K; b++) {
    for (let U = 0; U < full; U++) {
      if ((U >> b) & 1) best[U] = Math.min(best[U], best[U ^ (1 << b)]);
    }
  }
  const ways = new Array(K + 1).fill(0);
  for (let U = 0; U < full; U++) {
    if (best[U] + stock[U] >= G) ways[size[U]]++;
  }
  const fewest = ways.findIndex((x) => x > 0);
  return fewest < 0 ? null : [fewest, ways[fewest]];
}

const [n, K, G] = data.slice(0, 3).map(Number);
const c = data.slice(3, 3 + K).map(Number), h = [], reads = [];
for (let i = 0; i < n; i++) {
  h.push(Number(data[3 + K + 2 * i]));
  reads.push(data[4 + K + 2 * i]);
}
const answer = fewestVaults(n, K, G, c, h, reads);
console.log(answer === null ? "-1" : answer.join(" "));
