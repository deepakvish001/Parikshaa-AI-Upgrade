const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function findScams(k, rule, s) {
  const m = rule.length;
  const words = (m + 31) >> 5;
  const accept = Array.from({ length: 26 }, () => new Int32Array(words));
  for (let i = 0; i < m; i++)
    for (const ch of rule[i]) accept[ch.charCodeAt(0) - 97][i >> 5] |= 1 << (i & 31);
  const state = Array.from({ length: k + 1 }, () => new Int32Array(words));
  const spent = new Int32Array(words);
  let count = 0;
  let first = 0;
  for (let t = 0; t < s.length; t++) {
    const ok = accept[s.charCodeAt(t) - 97];
    spent.fill(0);
    for (let j = 0; j <= k; j++) {
      const row = state[j];
      let carry = 1;
      for (let w = 0; w < words; w++) {
        const old = row[w];
        const shifted = (old << 1) | carry;
        carry = old >>> 31;
        row[w] = (shifted & ok[w]) | spent[w];
        spent[w] = shifted;
      }
    }
    if ((state[k][(m - 1) >> 5] >>> ((m - 1) & 31)) & 1) {
      count++;
      if (first === 0) first = t - m + 2;
    }
  }
  return [count, first];
}

const m = Number(data[0]);
const k = Number(data[1]);
console.log(findScams(k, data.slice(2, 2 + m), data[2 + m]).join(" "));
