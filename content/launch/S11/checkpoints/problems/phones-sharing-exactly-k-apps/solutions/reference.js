const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// phones[i] is the app set of phone i as a bit mask. Return one count for each phone.
function sharedExactly(n, m, k, phones) {
  const size = 1 << m;
  const table = new Float64Array(size);
  for (const x of phones) table[x]++;
  for (let j = 0; j < m; j++)
    for (let s = 0; s < size; s++)
      if (!((s >> j) & 1)) table[s] += table[s | (1 << j)];
  const choose = [];
  for (let a = 0; a <= m; a++) {
    choose.push(new Array(m + 1).fill(0));
    choose[a][0] = 1;
    for (let b = 1; b <= a; b++) choose[a][b] = choose[a - 1][b - 1] + choose[a - 1][b];
  }
  const bits = new Int32Array(size);
  for (let s = 1; s < size; s++) bits[s] = bits[s >> 1] + (s & 1);
  for (let s = 0; s < size; s++) {
    const c = bits[s];
    table[s] *= c >= k ? ((c - k) % 2 ? -choose[c][k] : choose[c][k]) : 0;
  }
  for (let j = 0; j < m; j++)
    for (let s = 0; s < size; s++)
      if ((s >> j) & 1) table[s] += table[s ^ (1 << j)];
  return phones.map((x) => table[x] - (bits[x] === k ? 1 : 0));
}

const [n, m, k] = data;
console.log(sharedExactly(n, m, k, data.slice(3)).join(" "));
