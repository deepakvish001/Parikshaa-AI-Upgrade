const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function census(word) {
  const most = 2 * word.length + 2;
  const link = new Int32Array(most), length = new Int32Array(most);
  const go = new Int32Array(most * 26);
  link[0] = -1;
  let states = 1, last = 0;
  for (const ch of word) {
    const c = ch.charCodeAt(0) - 97, cur = states++;
    length[cur] = length[last] + 1;
    let p = last;
    while (p >= 0 && !go[p * 26 + c]) {
      go[p * 26 + c] = cur;
      p = link[p];
    }
    if (p >= 0) {
      const q = go[p * 26 + c];
      if (length[p] + 1 === length[q]) link[cur] = q;
      else {
        const clone = states++;
        length[clone] = length[p] + 1;
        link[clone] = link[q];
        go.copyWithin(clone * 26, q * 26, q * 26 + 26);
        while (p >= 0 && go[p * 26 + c] === q) {
          go[p * 26 + c] = clone;
          p = link[p];
        }
        link[q] = link[cur] = clone;
      }
    }
    last = cur;
  }
  const order = Array.from({ length: states }, (_, i) => i).sort((x, y) => length[y] - length[x]);
  const grundy = new Int32Array(states);
  const words = new Array(28).fill(0);
  for (const state of order) {
    let seen = 0;
    for (let c = 0; c < 26; c++) if (go[state * 26 + c]) seen |= 1 << grundy[go[state * 26 + c]];
    let g = 0;
    while ((seen >> g) & 1) g++;
    grundy[state] = g;
    if (state) words[g] += length[state] - length[link[state]];
  }
  return words;
}
function winningPairs(a, b) {
  const first = census(a), second = census(b);
  let na = 0n, nb = 0n, equal = 0n;
  for (let g = 0; g < 28; g++) {
    na += BigInt(first[g]);
    nb += BigInt(second[g]);
    equal += BigInt(first[g]) * BigInt(second[g]);
  }
  return na * nb - equal;
}

console.log(String(winningPairs(data[0], data[1])));
