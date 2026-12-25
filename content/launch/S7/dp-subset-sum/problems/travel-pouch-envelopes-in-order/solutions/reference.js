const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of valid put/take plans that end with t, modulo 1000000007.
function pouchWays(n, c, t, w) {
  let ways = new Array(c + 1).fill(0);
  ways[0] = 1;
  for (const x of w) {
    const nxt = new Array(c + 1).fill(0);
    for (let v = 0; v <= c; v++) {
      if (v >= x) nxt[v] = ways[v - x];
      if (v + x <= c) nxt[v] = (nxt[v] + ways[v + x]) % 1000000007;
    }
    ways = nxt;
  }
  return ways[t];
}

console.log(pouchWays(data[0], data[1], data[2], data.slice(3)));
