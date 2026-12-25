const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return heights 1..n in an order whose strips add up to S, or an empty array if there is none.
function jointStrips(n, S) {
  let missing = (n * (n - 1)) / 2 - S;
  const half = Math.floor((n - 1) / 2);
  if (missing < 0 || missing > half * (n - 1 - half)) return [];
  const own = new Array(n + 1).fill(1);
  const after = new Array(n + 1).fill(0);
  own[n] = 0;
  for (let w = 1; missing > 0; w++) {
    const d = Math.min(missing, n - 2 * w);
    own[w + d] = 0;
    own[w] = 2;
    missing -= d;
  }
  const chains = [];
  for (let h = n; h >= 1; h--) {
    if (own[h] === 0) {
      chains.push([h, h]);
    } else if (own[h] === 1) {
      const c = chains[chains.length - 1];
      after[c[1]] = h;
      c[1] = h;
    } else {
      const second = chains.pop();
      const c = chains[chains.length - 1];
      after[c[1]] = h;
      after[h] = second[0];
      c[1] = second[1];
    }
  }
  const row = [];
  for (let h = chains[0][0]; h !== 0; h = after[h]) row.push(h);
  return row;
}

const out = [];
for (let q = 0; q < data[0]; q++) {
  const row = jointStrips(data[1 + 2 * q], data[2 + 2 * q]);
  out.push(row.length ? row.join(" ") : "-1");
}
console.log(out.join("\n"));
