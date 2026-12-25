const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Walk from (0, 0) to (h, w) through (p, q), only down or right. Return the count mod 1000000007.
function routes(h, w, p, q) {
  const mod = 1000000007;
  const ways = new Array(w + 1).fill(0);
  ways[0] = 1;
  for (let i = 0; i <= h; i++) {
    for (let j = 0; j <= w; j++) {
      if (!((i <= p && j <= q) || (i >= p && j >= q))) ways[j] = 0;
      else if (j > 0) ways[j] = (ways[j] + ways[j - 1]) % mod;
    }
  }
  return ways[w];
}

console.log(String(routes(data[0], data[1], data[2], data[3])));
