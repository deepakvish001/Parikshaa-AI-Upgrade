const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const WORDS = 3200;
const levels = Array.from({ length: 18 }, () => new Uint32Array(WORDS + 2));
const needed = new Uint8Array(1 << 17);
const head = new Int32Array(1 << 17).fill(-1);
let link;
let startOf;
let result;

function walk(d, depth) {
  const cur = levels[depth];
  for (let i = head[d]; i >= 0; i = link[i]) {
    const s = startOf[i];
    result[i] = (cur[s >>> 5] >>> (s & 31)) & 1 ? "1" : "0";
  }
  let k = 0;
  while (1 << k <= d) k++;
  for (; k < 17; k++) {
    const child = d | (1 << k);
    if (!needed[child]) continue;
    const next = levels[depth + 1];
    const step = 1 << k;
    const w = step >>> 5;
    const b = step & 31;
    for (let x = 0; x < WORDS; x++) {
      const low = x + w < WORDS ? cur[x + w] : 0;
      const high = x + w + 1 < WORDS ? cur[x + w + 1] : 0;
      next[x] = cur[x] ^ (b ? (low >>> b) | (high << (32 - b)) : low);
    }
    walk(child, depth + 1);
  }
}
// parts: list of [l, r]. Return a string with one colour per part.
function topStones(n, row, parts) {
  const q = parts.length;
  link = new Int32Array(q);
  startOf = new Int32Array(q);
  result = new Array(q);
  for (let i = 0; i < q; i++) {
    let d = parts[i][1] - parts[i][0];
    startOf[i] = parts[i][0] - 1;
    link[i] = head[d];
    head[d] = i;
    while (d > 0 && !needed[d]) {
      needed[d] = 1;
      d ^= 1 << (31 - Math.clz32(d));
    }
  }
  for (let s = 0; s < n; s++) if (row[s] === "1") levels[0][s >>> 5] |= 1 << (s & 31);
  walk(0, 0);
  return result.join("");
}

const n = Number(data[0]);
const q = Number(data[1]);
const parts = [];
for (let i = 0; i < q; i++) parts.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
console.log(topStones(n, data[2], parts));
