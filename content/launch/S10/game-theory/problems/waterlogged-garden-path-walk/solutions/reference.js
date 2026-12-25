const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// path[0..n] has '.' and '#'. Return the smallest winning first move, or 0.
function shortestWin(n, k, path) {
  let last = 0;
  for (let x = 1; x < n; x++) {
    if (path[x] === "." && x - last > k) last = x;
  }
  return n - last <= k ? n - last : 0;
}

console.log(shortestWin(Number(data[0]), Number(data[1]), data[2]));
