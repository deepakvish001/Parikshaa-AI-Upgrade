const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the gap of camera i. Return [count, first].
function flashSeconds(n, T, k, a) {
  const same = new Int32Array(T + 1), flashes = new Int32Array(T + 1);
  for (const x of a) if (x <= T) same[x]++;
  for (let d = 1; d <= T; d++) {
    if (same[d] === 0) continue;
    for (let t = d; t <= T; t += d) flashes[t] += same[d];
  }
  let total = 0, first = 0;
  for (let t = 1; t <= T; t++) {
    if (flashes[t] === k) {
      total++;
      if (first === 0) first = t;
    }
  }
  return [total, first];
}

const [n, T, k] = data;
console.log(flashSeconds(n, T, k, data.slice(3)).join(" "));
