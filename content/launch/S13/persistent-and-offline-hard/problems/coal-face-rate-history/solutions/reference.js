const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// commands[i - 1] = [l, r, v] of hour i, questions[j] = [l, r, a, b]. Return the answers.
function coalDug(n, commands, questions) {
  const t = commands.length;
  const due = Array.from({ length: t + 1 }, () => []);
  questions.forEach(([, , a, b], j) => {
    due[b].push([j, 1]);
    due[a - 1].push([j, -1]);
  });
  const answer = new Array(questions.length).fill(0);
  // coal of section x up to hour T is A[x] * T + C[x]; four Fenwick trees keep the range sums of A and C
  const a1 = new Float64Array(n + 2);
  const a2 = new Float64Array(n + 2);
  const c1 = new Float64Array(n + 2);
  const c2 = new Float64Array(n + 2);
  const add = (from, d, hour) => {
    const e = -d * (hour - 1);
    for (let x = from; x <= n; x += x & -x) {
      a1[x] += d;
      a2[x] += d * from;
      c1[x] += e;
      c2[x] += e * from;
    }
  };
  const upTo = (p, hour) => {
    let s1 = 0;
    let s2 = 0;
    for (let x = p; x > 0; x &= x - 1) {
      s1 += a1[x] * hour + c1[x];
      s2 += a2[x] * hour + c2[x];
    }
    return s1 * (p + 1) - s2;
  };
  // Pieces of equal rate: end[s] and rate[s] at their first section s, and a bit set of the first sections in two levels.
  const end = new Int32Array(n + 2);
  const rate = new Int32Array(n + 2);
  const mark = new Int32Array((n >> 5) + 2);
  const markUp = new Int32Array((n >> 10) + 2);
  const lastBit = (word, upto) => {
    const m = word & (-1 >>> (31 - upto));
    return m === 0 ? -1 : 31 - Math.clz32(m);
  };
  const setMark = (s) => {
    mark[s >> 5] |= 1 << (s & 31);
    markUp[s >> 10] |= 1 << ((s >> 5) & 31);
  };
  const clearMark = (s) => {
    mark[s >> 5] &= ~(1 << (s & 31));
    if (mark[s >> 5] === 0) markUp[s >> 10] &= ~(1 << ((s >> 5) & 31));
  };
  const pieceOf = (x) => {
    let w = x >> 5;
    let bit = lastBit(mark[w], x & 31);
    if (bit < 0) {
      w--;
      let g = w >> 5;
      let up = lastBit(markUp[g], w & 31);
      while (up < 0) up = lastBit(markUp[--g], 31);
      w = g * 32 + up;
      bit = lastBit(mark[w], 31);
    }
    return w * 32 + bit;
  };
  const cut = (p) => {
    const s = pieceOf(p);
    if (s === p) return;
    end[p] = end[s];
    rate[p] = rate[s];
    end[s] = p - 1;
    setMark(p);
  };
  end[1] = n;
  setMark(1);
  for (let hour = 1; hour <= t; hour++) {
    const [l, r, v] = commands[hour - 1];
    cut(l);
    if (r < n) cut(r + 1);
    for (let s = l; s <= r; s = end[s] + 1) {
      const change = v - rate[s];
      if (change !== 0) {
        add(s, change, hour);
        add(end[s] + 1, -change, hour);
      }
      if (s !== l) clearMark(s);
    }
    end[l] = r;
    rate[l] = v;
    for (const [j, sign] of due[hour]) {
      answer[j] += sign * (upTo(questions[j][1], hour) - upTo(questions[j][0] - 1, hour));
    }
  }
  return answer;
}

const [n, t, q] = data;
const commands = [];
const questions = [];
let at = 3;
for (let i = 0; i < t; i++, at += 3) commands.push(data.slice(at, at + 3));
for (let j = 0; j < q; j++, at += 4) questions.push(data.slice(at, at + 4));
console.log(coalDug(n, commands, questions).join("\n"));
