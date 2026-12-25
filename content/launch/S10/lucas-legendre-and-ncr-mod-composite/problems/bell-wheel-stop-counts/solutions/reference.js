const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n is a BigInt and p is a number. Return p BigInt counts.
function stopCounts(n, p) {
  const small = [[1]];
  for (let d = 1; d < p; d++) {
    const row = new Array(d + 1).fill(1);
    for (let j = 1; j < d; j++) row[j] = (small[d - 1][j - 1] + small[d - 1][j]) % p;
    small.push(row);
  }
  let ways = new Array(p).fill(0n);
  ways[1] = 1n;
  const P = BigInt(p);
  for (let rest = n; rest > 0n; rest /= P) {
    const d = Number(rest % P);
    const next = new Array(p).fill(0n);
    for (let j = 0; j <= d; j++) {
      const c = small[d][j];
      for (let x = 1; x < p; x++) if (ways[x]) next[(x * c) % p] += ways[x];
    }
    ways = next;
  }
  let used = 0n;
  for (let x = 1; x < p; x++) used += ways[x];
  ways[0] = n + 1n - used;
  return ways;
}

console.log(stopCounts(BigInt(data[0]), Number(data[1])).join(" "));
