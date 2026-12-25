const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops[j] = [t, a, b]. Return the answers of the questions.
function runShow(n, ops) {
  const pic = new Int32Array(n);
  const at = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) { pic[i] = i + 1; at[i + 1] = i; }
  let d = 1, off = 0;
  const out = [];
  const idx = (p) => ((d * (p - 1 - off)) % n + n) % n;
  for (const [t, a, b] of ops) {
    if (t === 1) off = (off + a) % n;
    else if (t === 2) { d = -d; off = (n - 1 - off + n) % n; }
    else if (t === 3) {
      const i = idx(a), j = idx(b);
      const keep = pic[i]; pic[i] = pic[j]; pic[j] = keep;
      at[pic[i]] = i; at[pic[j]] = j;
    } else if (t === 4) out.push(pic[idx(a)]);
    else out.push(((d * at[a] + off) % n + n) % n + 1);
  }
  return out;
}

const ops = [];
for (let j = 0; j < data[1]; j++) ops.push(data.slice(2 + 3 * j, 5 + 3 * j));
console.log(runShow(data[0], ops).join("\n"));
