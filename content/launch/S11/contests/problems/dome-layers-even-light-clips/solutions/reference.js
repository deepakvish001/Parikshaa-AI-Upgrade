const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function restfulClips(n, left, right) {
  const changeA = new Int32Array(n + 2);
  const changeB = new Int32Array(n + 2);
  for (let i = 0; i < left.length; i++) {
    const a = (Math.random() * 1073741824) | 0;
    const b = (Math.random() * 4194304) | 0;
    changeA[left[i]] ^= a;
    changeA[right[i] + 1] ^= a;
    changeB[left[i]] ^= b;
    changeB[right[i] + 1] ^= b;
  }
  const seen = new Map([[0, 1]]);
  let onA = 0, onB = 0, pa = 0, pb = 0, total = 0;
  for (let t = 1; t <= n; t++) {
    onA ^= changeA[t];
    onB ^= changeB[t];
    pa ^= onA;
    pb ^= onB;
    const key = pa * 4194304 + pb;
    const previous = seen.get(key) || 0;
    total += previous;
    seen.set(key, previous + 1);
  }
  return total;
}

const n = data[0];
const m = data[1];
const left = [], right = [];
for (let i = 0; i < m; i++) {
  left.push(data[2 + 2 * i]);
  right.push(data[3 + 2 * i]);
}
console.log(String(restfulClips(n, left, right)));
