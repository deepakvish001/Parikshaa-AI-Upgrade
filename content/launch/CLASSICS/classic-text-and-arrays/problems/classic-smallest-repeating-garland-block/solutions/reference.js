const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the shortest block that repeats 2 or more times to make garland, else "NONE".
function smallestBlock(garland) {
  const n = garland.length;
  const pi = new Int32Array(n);
  for (let i = 1; i < n; i++) {
    let k = pi[i - 1];
    while (k > 0 && garland[i] !== garland[k]) k = pi[k - 1];
    if (garland[i] === garland[k]) k++;
    pi[i] = k;
  }
  const p = n - pi[n - 1];
  if (p < n && n % p === 0) return garland.slice(0, p);
  return "NONE";
}

console.log(smallestBlock(data[0]));
