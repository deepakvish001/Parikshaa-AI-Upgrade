const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Lengths go past 2^53, so they are BigInt, capped at CAP (every p is at most 10^18 < CAP).
const CAP = 2000000000000000000n;

function capMin(x) {
  return x < CAP ? x : CAP;
}

function kthChar(s, p) {
  const n = s.length;
  const match = new Int32Array(n);
  const body = new Array(n).fill(0n);
  const stack = []; // frames: [index of '[', length before the block, multiplier]
  let cur = 0n;
  let k = 0;
  for (let i = 0; i < n; i++) {
    const c = s[i];
    if (c >= "0" && c <= "9") k = k * 10 + (c.charCodeAt(0) - 48);
    else if (c === "[") {
      stack.push([i, cur, k]);
      cur = 0n;
      k = 0;
    } else if (c === "]") {
      const [o, before, mult] = stack.pop();
      match[o] = i;
      body[o] = cur;
      cur = capMin(before + capMin(BigInt(mult) * cur));
    } else cur = capMin(cur + 1n);
  }
  if (p > cur) return "-";
  let i = 0;
  while (true) {
    const c = s[i];
    if (c >= "a" && c <= "z") {
      if (p === 1n) return c;
      p -= 1n;
      i++;
      continue;
    }
    let kk = 0;
    while (s[i] >= "0" && s[i] <= "9") kk = kk * 10 + (s.charCodeAt(i++) - 48);
    const o = i;
    const size = capMin(BigInt(kk) * body[o]);
    if (p <= size) {
      p = ((p - 1n) % body[o]) + 1n;
      i = o + 1;
    } else {
      p -= size;
      i = match[o] + 1;
    }
  }
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) out.push(kthChar(data[1 + 2 * q], BigInt(data[2 + 2 * q])));
process.stdout.write(out.join("\n") + "\n");
