const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// diary holds [kind, a, b, t]; t is 0 for a question. Return [line, 0/1] or [-1, -1] per question.
function sinceWhen(n, diary) {
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const flip = new Int32Array(n + 1);
  const born = new Int32Array(n + 1).fill(1 << 30);
  for (let i = 0; i <= n; i++) parent[i] = i;
  const out = [];
  let line = 0;
  for (let [kind, a, b, t] of diary) {
    line++;
    if (kind === 1) {
      let pa = 0, pb = 0;
      while (parent[a] !== a) { pa ^= flip[a]; a = parent[a]; }
      while (parent[b] !== b) { pb ^= flip[b]; b = parent[b]; }
      if (a !== b) {
        if (size[a] < size[b]) [a, b] = [b, a];
        parent[b] = a;
        flip[b] = pa ^ pb ^ t;
        born[b] = line;
        size[a] += size[b];
      }
      continue;
    }
    let last = 0, side = 0;
    while (a !== b) {
      if (born[a] > born[b]) [a, b] = [b, a];
      if (parent[a] === a) { last = side = -1; break; }
      last = born[a];
      side ^= flip[a];
      a = parent[a];
    }
    out.push([last, side]);
  }
  return out;
}

const n = data[0], q = data[1];
const diary = [];
for (let i = 0, pos = 2; i < q; i++) {
  const kind = data[pos], a = data[pos + 1], b = data[pos + 2];
  pos += 3;
  diary.push([kind, a, b, kind === 1 ? data[pos++] : 0]);
}
console.log(sinceWhen(n, diary).map(([line, side]) => (line < 0 ? "unknown" : `${line} ${side ? "different" : "same"}`)).join("\n"));
