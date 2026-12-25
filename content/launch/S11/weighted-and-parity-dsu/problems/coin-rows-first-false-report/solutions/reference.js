const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lines holds [kind, a, b, len, d]; len and d are 0 for a question. Return the output lines joined by "\n".
function blockReports(n, lines) {
  const levels = 32 - Math.clz32(n);
  const parent = [], members = [], shift = [];
  for (let k = 0; k < levels; k++) {
    parent.push(Int32Array.from({ length: n + 1 }, (_, i) => i));
    members.push(new Int32Array(n + 1).fill(1));
    shift.push(new Float64Array(n + 1));
  }
  let total = 0;
  const find = (k, x) => {
    const up = parent[k], extra = shift[k];
    total = 0;
    while (up[x] !== x) { total += extra[x]; x = up[x]; }
    return x;
  };
  const merge = (k, a, b, d) => {
    let u = find(k, a);
    const pa = total;
    let v = find(k, b);
    const pb = total;
    if (u === v) return pb - pa === d;
    let w = pa + d - pb;
    if (members[k][u] < members[k][v]) {
      [u, v] = [v, u];
      w = -w;
    }
    parent[k][v] = u;
    shift[k][v] = w;
    members[k][u] += members[k][v];
    if (k === 0) return true;
    const half = 1 << (k - 1);
    return merge(k - 1, a, b, d) && merge(k - 1, a + half, b + half, d);
  };
  const out = [];
  let bad = 0, line = 0;
  for (const [kind, a, b, len, d] of lines) {
    line++;
    if (kind === 1) {
      const k = 31 - Math.clz32(len), rest = len - (1 << k);
      if (!(merge(k, a, b, d) && merge(k, a + rest, b + rest, d))) {
        bad = line;
        break;
      }
    } else {
      const u = find(0, a);
      const pa = total;
      const v = find(0, b);
      const pb = total;
      out.push(u === v ? String(pb - pa) : "?");
    }
  }
  out.push(String(bad));
  return out.join("\n");
}

const n = data[0], q = data[1];
const lines = [];
for (let i = 0, pos = 2; i < q; i++) {
  if (data[pos] === 1) {
    lines.push(data.slice(pos, pos + 5));
    pos += 5;
  } else {
    lines.push([2, data[pos + 1], data[pos + 2], 0, 0]);
    pos += 3;
  }
}
console.log(blockReports(n, lines));
