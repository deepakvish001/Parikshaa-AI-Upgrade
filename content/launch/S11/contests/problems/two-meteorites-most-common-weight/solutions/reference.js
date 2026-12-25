const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a holds the n weights. Return [total, pairs].
function commonWeight(n, a) {
  const S = 400000;
  const freq = new Int32Array(S + 1);
  for (const x of a) freq[x]++;
  const kinds = [];
  for (let v = 1; v <= S; v++) if (freq[v]) kinds.push(v);
  const ways = new Float64Array(2 * S + 1);
  for (let i = 0; i < kinds.length; i++) {
    for (let j = i; j < kinds.length; j++) {
      const cx = freq[kinds[i]], cy = freq[kinds[j]];
      ways[kinds[i] + kinds[j]] += i === j ? (cx * (cx - 1)) / 2 : cx * cy;
    }
  }
  let best = 0;
  for (let s = 1; s <= 2 * S; s++) if (ways[s] > ways[best]) best = s;
  return [best, ways[best]];
}

const n = data[0];
const a = data.slice(1, n + 1);
console.log(commonWeight(n, a).join(" "));
