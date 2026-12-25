const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [largest OR, number of non-empty squads that reach it].
function maxOrCount(n, a) {
  const ways = new Int32Array(1 << 17);
  ways[0] = 1;
  let top = 0;
  for (const x of a) {
    top |= x;
    for (let v = (1 << 17) - 1; v >= 0; v--) if (ways[v]) ways[v | x] += ways[v];
  }
  return [top, ways[top] - (top === 0 ? 1 : 0)];
}

console.log(maxOrCount(data[0], data.slice(1)).join(" "));
