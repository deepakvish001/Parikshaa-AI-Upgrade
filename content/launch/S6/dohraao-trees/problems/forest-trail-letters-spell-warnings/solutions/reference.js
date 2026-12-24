const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countWarnings(n, parent, letter, words) {
  let size = 1;
  for (const w of words) size += w.length;
  const children = new Int32Array(size * 26);
  const ends = new Uint8Array(size);
  let used = 1;
  for (const word of words) {
    let node = 0;
    for (let i = word.length - 1; i >= 0; i--) {
      const slot = node * 26 + word.charCodeAt(i) - 97;
      if (!children[slot]) children[slot] = used++;
      node = children[slot];
    }
    ends[node] = 1;
  }
  let total = 0;
  for (let hut = 2; hut <= n; hut++) {
    let node = 0;
    let at = hut;
    while (at > 1) {
      node = children[node * 26 + letter.charCodeAt(at) - 97];
      if (!node) break;
      total += ends[node];
      at = parent[at];
    }
  }
  return total;
}

const n = Number(data[0]);
const m = Number(data[1]);
let at = 2;
let parent = [0, 0];
let letter = "  ";
if (n > 1) {
  parent = parent.concat(data.slice(at, at + n - 1).map(Number));
  at += n - 1;
  letter += data[at];
  at += 1;
}
console.log(countWarnings(n, parent, letter, data.slice(at, at + m)));
