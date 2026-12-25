const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return one string per opening: "WIN t", "LOSE t" or "DRAW". The empty opening is "-".
function bellDuel(k, banned, openings) {
  let cap = 1;
  for (const p of banned) cap += p.length;
  const child = new Int32Array(cap * k).fill(-1);
  const go = new Int32Array(cap * k);
  const end = new Uint8Array(cap);
  let m = 1;
  for (const p of banned) {
    let s = 0;
    for (let i = 0; i < p.length; i++) {
      const x = p.charCodeAt(i) - 97;
      if (child[s * k + x] < 0) child[s * k + x] = m++;
      s = child[s * k + x];
    }
    end[s] = 1;
  }
  const fail = new Int32Array(m);
  const order = [0];
  for (let i = 0; i < order.length; i++) {
    const s = order[i];
    end[s] |= end[fail[s]];
    for (let x = 0; x < k; x++) {
      const t = child[s * k + x];
      const back = s ? go[fail[s] * k + x] : 0;
      if (t < 0) go[s * k + x] = back;
      else {
        go[s * k + x] = t;
        fail[t] = back;
        order.push(t);
      }
    }
  }
  const before = Array.from({ length: m }, () => []);
  for (let s = 0; s < m; s++) {
    if (end[s]) continue;
    for (let x = 0; x < k; x++) before[go[s * k + x]].push(s);
  }
  const result = new Int32Array(m);
  const strikes = new Int32Array(m);
  const left = new Int32Array(m).fill(k);
  const line = [];
  for (let s = 0; s < m; s++) {
    if (end[s]) {
      result[s] = 1;
      line.push(s);
    }
  }
  for (let i = 0; i < line.length; i++) {
    const t = line[i];
    for (const s of before[t]) {
      if (result[s] !== 0) continue;
      if (result[t] < 0) {
        result[s] = 1;
      } else {
        if (--left[s] > 0) continue;
        result[s] = -1;
      }
      strikes[s] = strikes[t] + 1;
      line.push(s);
    }
  }
  return openings.map((o) => {
    let s = 0;
    if (o !== "-") for (let i = 0; i < o.length; i++) s = go[s * k + o.charCodeAt(i) - 97];
    if (result[s] === 0) return "DRAW";
    return (result[s] > 0 ? "WIN " : "LOSE ") + strikes[s];
  });
}

const k = Number(words[0]);
const n = Number(words[1]);
const q = Number(words[2]);
console.log(bellDuel(k, words.slice(3, 3 + n), words.slice(3 + n, 3 + n + q)).join("\n"));
