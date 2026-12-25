const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries[k] = [l1, r1, l2, r2]. Return one number per query.
function compareStretches(colour, queries) {
  const n = colour.length, q = queries.length;
  const ends = Array.from({ length: n + 1 }, () => []);
  queries.forEach(([l1, r1, l2, r2], k) => {
    ends[r1].push([2 * k, l1]);
    ends[r2].push([2 * k + 1, l2]);
  });
  const first = new Int32Array(100001), second = new Int32Array(100001), last = new Int32Array(100001);
  for (let c = 0; c <= 100000; c++) {
    first[c] = (Math.random() * 4294967296) | 0;
    second[c] = (Math.random() * 4294967296) | 0;
  }
  const codeA = new Int32Array(n + 1), codeB = new Int32Array(n + 1), many = new Int32Array(n + 1);
  const gotA = new Int32Array(2 * q), gotB = new Int32Array(2 * q), gotMany = new Int32Array(2 * q);
  function add(i, c, one) {
    for (; i <= n; i += i & -i) {
      codeA[i] ^= first[c];
      codeB[i] ^= second[c];
      many[i] += one;
    }
  }
  for (let r = 1; r <= n; r++) {
    const c = colour[r - 1];
    if (last[c]) add(last[c], c, -1);
    add(r, c, 1);
    last[c] = r;
    for (const [slot, left] of ends[r]) {
      let a = 0, b = 0, total = 0;
      for (let i = r; i > 0; i &= i - 1) {
        a ^= codeA[i];
        b ^= codeB[i];
        total += many[i];
      }
      for (let i = left - 1; i > 0; i &= i - 1) {
        a ^= codeA[i];
        b ^= codeB[i];
        total -= many[i];
      }
      gotA[slot] = a;
      gotB[slot] = b;
      gotMany[slot] = total;
    }
  }
  return queries.map((_, k) => {
    const x = 2 * k, y = x + 1;
    return gotA[x] === gotA[y] && gotB[x] === gotB[y] && gotMany[x] === gotMany[y] ? gotMany[x] : -1;
  });
}

const n = data[0], q = data[1];
const colour = data.slice(2, 2 + n);
const queries = [];
for (let k = 0, at = 2 + n; k < q; k++, at += 4) queries.push(data.slice(at, at + 4));
console.log(compareStretches(colour, queries).join("\n"));
