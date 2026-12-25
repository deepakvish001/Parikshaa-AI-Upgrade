const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function ropeTriples(n, a) {
  const V = 4096, W = 531441;
  const many = new Float64Array(V);
  for (const x of a) many[x]++;
  const three = new Int32Array(V);
  for (let x = 1; x < V; x++) three[x] = three[x >> 1] * 3 + (x & 1);
  // table[w]: digit 0 or 2 of w fixes a bit to 0 or 1, digit 1 leaves it free
  const table = new Float64Array(W);
  for (let x = 0; x < V; x++) table[2 * three[x]] = many[x];
  for (let step = 1; step < W; step *= 3)
    for (let at = 0; at < W; at += 3 * step)
      for (let i = at; i < at + step; i++) table[i + step] = table[i] + table[i + 2 * step];
  const tags = [];
  let total = 0, ones = 0, twos = 0;
  for (let x = 0; x < V; x++) {
    if (many[x] === 0) continue;
    tags.push(x);
    total += twos * many[x];
    twos += ones * many[x];
    ones += many[x];
  }
  for (let i = 0; i < tags.length; i++) {
    const fa = many[tags[i]], code = three[tags[i]];
    let flat = 0;
    for (let j = i + 1; j < tags.length; j++) {
      const fc = many[tags[j]];
      flat += fc * (table[code + three[tags[j]]] - fa - fc);
    }
    total -= fa * flat;
  }
  return total;
}

console.log(String(ropeTriples(data[0], data.slice(1, data[0] + 1))));
