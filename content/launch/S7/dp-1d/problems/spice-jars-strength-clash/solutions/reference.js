const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function strongestBlend(s, d) {
  let top = 0;
  for (const x of s) if (x > top) top = x;
  const total = new Array(top + 1).fill(0);
  const best = new Array(top + 1).fill(0);
  for (const x of s) total[x] += x;
  for (let v = 1; v <= top; v++) {
    const before = v - d - 1 > 0 ? best[v - d - 1] : 0;
    best[v] = Math.max(best[v - 1], total[v] + before);
  }
  return best[top];
}

console.log(strongestBlend(data.slice(2), data[1]));
