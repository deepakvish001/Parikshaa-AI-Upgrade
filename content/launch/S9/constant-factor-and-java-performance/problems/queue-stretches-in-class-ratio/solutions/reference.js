const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the number of fair stretches.
function quotaStretches(n, p, q, r, queue) {
  const seen = new Map([[0, 1]]);
  let x = 0, y = 0, fair = 0;
  for (let i = 0; i < n; i++) {
    if (queue[i] === "S") {
      x += q;
      y += r;
    } else if (queue[i] === "A") x -= p;
    else y -= p;
    const key = x * 40000000 + y;
    const earlier = seen.get(key) || 0;
    fair += earlier;
    seen.set(key, earlier + 1);
  }
  return fair;
}

console.log(quotaStretches(Number(data[0]), Number(data[1]), Number(data[2]), Number(data[3]), data[4]));
