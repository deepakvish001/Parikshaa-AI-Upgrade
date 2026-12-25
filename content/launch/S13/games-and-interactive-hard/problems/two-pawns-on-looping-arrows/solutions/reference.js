const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Arrow i goes from a[i] to b[i]. Return [first wins, second wins, draws].
function countStarts(n, m, a, b) {
  const outOf = Array.from({ length: n + 1 }, () => []), into = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < m; i++) {
    outOf[a[i]].push(b[i]);
    into[b[i]].push(a[i]);
  }
  const value = new Int32Array(n + 1).fill(-1);
  const unsure = Int32Array.from(outOf, (ways) => ways.length);
  let ready = [];
  for (let v = 1; v <= n; v++) ready.push(v);
  let level = 0;
  while (ready.length > 0) {
    const isReady = new Uint8Array(n + 1), canReturn = new Uint8Array(n + 1);
    for (const v of ready) isReady[v] = 1;
    const left = unsure.slice();
    const found = ready.filter((v) => left[v] === 0);
    for (let i = 0; i < found.length; i++) {
      const v = found[i];
      value[v] = level;
      for (const u of into[v]) {
        if (value[u] >= 0 || canReturn[u]) continue;
        canReturn[u] = 1;
        for (const w of into[u]) {
          if (--left[w] === 0 && isReady[w] && !canReturn[w] && value[w] < 0) found.push(w);
        }
      }
    }
    for (const v of found) for (const u of into[v]) unsure[u]--;
    ready = ready.filter((v) => canReturn[v]);
    level++;
  }
  const many = new Array(level + 1).fill(0);
  let calm = 0;
  for (let v = 1; v <= n; v++) {
    if (value[v] >= 0) {
      many[value[v]]++;
      calm++;
    }
  }
  const second = many.reduce((sum, x) => sum + x * x, 0);
  let first = calm * calm - second;
  for (let v = 1; v <= n; v++) {
    if (value[v] >= 0) continue;
    for (const g of new Set(outOf[v].map((u) => value[u]))) {
      if (g >= 0) first += 2 * many[g];
    }
  }
  return [first, second, n * n - first - second];
}

const [n, m] = data;
const a = [], b = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(countStarts(n, m, a, b).join(" "));
