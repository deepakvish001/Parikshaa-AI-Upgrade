const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const P = 1000000007;

function mulMod(a, b) {
  const high = Math.floor((a * b) / P);
  const r = (Math.imul(a, b) - Math.imul(high, P)) | 0;
  return r < 0 ? r + P : r >= P ? r - P : r;
}

// words[k]: word of kind k. gates[k][i][j]: path i+1 -> j+1. queries: [BigInt L, v].
function bellWalks(words, gates, queries) {
  const m = gates[0].length;
  const kids = words.map((w) => Array.from(w, (ch) => ch.charCodeAt(0) - 65));
  const size = [words.map(() => 1n)];
  const blocks = [gates];
  while (size[size.length - 1][0] < 10n ** 18n) {
    const d = size.length - 1;
    const sizes = [];
    const level = [];
    for (const word of kids) {
      let total = 0n;
      let product = null;
      for (const x of word) {
        total += size[d][x];
        if (product === null) {
          product = blocks[d][x];
          continue;
        }
        const block = blocks[d][x];
        const next = [];
        for (let i = 0; i < m; i++) {
          const row = new Array(m).fill(0);
          for (let k = 0; k < m; k++)
            for (let j = 0; j < m; j++) row[j] = (row[j] + mulMod(product[i][k], block[k][j])) % P;
          next.push(row);
        }
        product = next;
      }
      sizes.push(total);
      level.push(product);
    }
    size.push(sizes);
    blocks.push(level);
  }
  return queries.map(([length, v]) => {
    let rem = length;
    let walks = new Array(m).fill(0);
    walks[0] = 1;
    let c = 0;
    for (let d = size.length - 2; d >= 0; d--) {
      for (const x of kids[c]) {
        if (size[d][x] <= rem) {
          rem -= size[d][x];
          const next = new Array(m).fill(0);
          for (let i = 0; i < m; i++)
            for (let j = 0; j < m; j++) next[j] = (next[j] + mulMod(walks[i], blocks[d][x][i][j])) % P;
          walks = next;
        } else {
          c = x;
          break;
        }
      }
    }
    return walks[v - 1];
  });
}

const [m, s, q] = data.slice(0, 3).map(Number);
const words = data.slice(3, 3 + s);
let at = 3 + s;
const gates = [];
for (let k = 0; k < s; k++) {
  const block = [];
  for (let i = 0; i < m; i++) block.push(Array.from(data[at++], Number));
  gates.push(block);
}
const queries = [];
for (let i = 0; i < q; i++) {
  queries.push([BigInt(data[at]), Number(data[at + 1])]);
  at += 2;
}
console.log(bellWalks(words, gates, queries).join("\n"));
