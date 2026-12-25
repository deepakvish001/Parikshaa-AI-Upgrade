const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const LIMITQ = 26;
let codeX = 0;
let lieAt = 0;
let used = 0;
let truthParts = [];

function keepParts(parts, m, yes) {
  const out = [];
  for (const [l, r, lies] of parts) {
    if (l <= m) {
      const c = lies + (yes ? 0 : 1);
      if (c <= 1) out.push([l, Math.min(r, m), c]);
    }
    if (r > m) {
      const c = lies + (yes ? 1 : 0);
      if (c <= 1) out.push([Math.max(l, m + 1), r, c]);
    }
  }
  return out;
}

const weightOf = (parts, rem) => parts.reduce((s, [l, r, c]) => s + (r - l + 1) * (c ? 1 : rem), 0);

function ask(m) {
  if (used >= LIMITQ) {
    console.log("Too many questions");
    process.exit(0);
  }
  used++;
  let answer;
  if (codeX) {
    answer = codeX <= m !== (used === lieAt);
  } else {
    const rem = Math.max(LIMITQ - used + 1, 1);
    const wa = weightOf(keepParts(truthParts, m, true), rem);
    const wb = weightOf(keepParts(truthParts, m, false), rem);
    answer = wa > wb || (wa === wb && lieAt === 1);
  }
  truthParts = keepParts(truthParts, m, answer);
  return answer;
}

function findCode(n) {
  let parts = [[1, n, 0]];
  let asked = 0;
  for (;;) {
    let alive = 0;
    let clean = 0;
    for (const [l, r, c] of parts) {
      alive += r - l + 1;
      if (!c) clean += r - l + 1;
    }
    if (alive <= 1) break;
    const rem = Math.max(LIMITQ - asked, 1);
    let total = 0;
    for (const [l, r, c] of parts) total += (r - l + 1) * (c ? 1 : rem + 1);
    let doneClean = 0;
    let doneLied = 0;
    let m = 1;
    for (const [l, r, c] of parts) {
      const length = r - l + 1;
      const step = c ? 1 : rem - 1;
      const before = doneClean * rem + doneLied + (clean - doneClean);
      if (2 * (before + length * step) >= total) {
        let k = 1;
        if (step) k = Math.max(1, Math.floor((total - 2 * before + 2 * step - 1) / (2 * step)));
        const yes = before + k * step;
        m = l + k - 1;
        if (m > 1 && Math.abs(2 * (yes - step) - total) <= Math.abs(2 * yes - total)) m--;
        break;
      }
      if (c) doneLied += length;
      else doneClean += length;
    }
    const answer = ask(m);
    parts = keepParts(parts, m, answer);
    asked++;
  }
  return parts[0][0];
}

for (let i = 0; i < data[0]; i++) {
  const n = data[1 + 3 * i];
  codeX = data[2 + 3 * i];
  lieAt = data[3 + 3 * i];
  used = 0;
  truthParts = [[1, n, 0]];
  const found = findCode(n);
  if (codeX) console.log(found);
  else {
    const p = truthParts;
    console.log(p.length === 1 && p[0][0] === found && p[0][1] === found ? "sure" : "not sure");
  }
}
