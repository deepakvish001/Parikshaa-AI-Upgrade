const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// panel[i] has "1" for a dark square. Return a list of [rows, columns] strings.
function routerPasses(panel) {
  const n = panel.length;
  const m = panel[0].length;
  const words = (m + 31) >> 5;
  const basis = new Array(m).fill(null);
  const id = new Int32Array(m);
  const patterns = [];
  const member = [];
  for (let i = 0; i < n; i++) {
    const v = new Int32Array(words);
    const used = new Uint8Array(n);
    for (let j = 0; j < m; j++) if (panel[i][j] === "1") v[j >> 5] |= 1 << (j & 31);
    for (let j = 0; j < m; j++) {
      if (!((v[j >> 5] >>> (j & 31)) & 1)) continue;
      if (basis[j] !== null) {
        for (let w = j >> 5; w < words; w++) v[w] ^= basis[j][w];
        used[id[j]] ^= 1;
        continue;
      }
      const k = patterns.length;
      basis[j] = v;
      id[j] = k;
      patterns.push(Array.from({ length: m }, (_, c) => ((v[c >> 5] >>> (c & 31)) & 1 ? "1" : "0")).join(""));
      used[k] = 1;
      break;
    }
    member.push(used);
  }
  return patterns.map((cols, k) => [member.map((u) => (u[k] ? "1" : "0")).join(""), cols]);
}

const n = Number(data[0]);
const passes = routerPasses(data.slice(2, 2 + n));
console.log([String(passes.length), ...passes.map((p) => p.join(" "))].join("\n"));
