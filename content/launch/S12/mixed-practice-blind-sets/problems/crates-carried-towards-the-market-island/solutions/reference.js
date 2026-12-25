const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] is p_i for i = 2..n; crates[i] is a_i; both are 1-based. Return n numbers.
function winningMoves(n, parent, crates) {
  const colour = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) colour[i] = colour[parent[i]] ^ 1;
  const x = [0, 0], odd = [0, 0];
  for (let v = 1; v <= n; v++) x[colour[v] ^ 1] ^= crates[v];
  const good = (c, child, up) => {
    const need = (crates[up] ^ x[c]) - crates[up];
    return need > 0 && need <= crates[child] ? 1 : 0;
  };
  for (let v = 1; v <= n; v++) {
    const c = colour[v] ^ 1;
    if ((crates[v] ^ x[c]) < crates[v]) odd[c]++;
  }
  const even = [new Int32Array(n + 1), new Int32Array(n + 1)];
  for (let i = 2; i <= n; i++) even[colour[i]][1] += good(colour[i], i, parent[i]);
  for (let i = 2; i <= n; i++) {
    const p = parent[i], c = colour[i];
    even[0][i] = even[0][p];
    even[1][i] = even[1][p];
    even[c][i] -= good(c, i, p);
    even[c ^ 1][i] += good(c ^ 1, p, i);
  }
  const out = [];
  for (let r = 1; r <= n; r++) out.push(odd[colour[r]] + even[colour[r]][r]);
  return out;
}

const n = data[0];
const parent = [0, 0, ...data.slice(1, n)];
const crates = [0, ...data.slice(n, 2 * n)];
console.log(winningMoves(n, parent, crates).join(" "));
