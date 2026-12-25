const data = require("fs").readFileSync(0, "utf8").trim();

function gcd(a, b) {
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return Math.abs(a);
}

function totalBeat(s) {
  const n = s.length, cap = 2 * n + 2;
  const step = new Int32Array(cap * 26);
  const link = new Int32Array(cap), len = new Int32Array(cap), beat = new Int32Array(cap);
  const first = new Int32Array(cap).fill(-1);
  link[0] = -1;
  let last = 0, used = 1;
  for (let place = 0; place < n; place++) {
    const c = s.charCodeAt(place) - 97;
    const cur = used++;
    len[cur] = len[last] + 1;
    first[cur] = place;
    let p = last;
    while (p >= 0 && step[p * 26 + c] === 0) {
      step[p * 26 + c] = cur;
      p = link[p];
    }
    if (p >= 0) {
      const q = step[p * 26 + c];
      if (len[q] === len[p] + 1) {
        link[cur] = q;
      } else {
        const clone = used++;
        step.copyWithin(clone * 26, q * 26, q * 26 + 26);
        link[clone] = link[q];
        len[clone] = len[p] + 1;
        while (p >= 0 && step[p * 26 + c] === q) {
          step[p * 26 + c] = clone;
          p = link[p];
        }
        link[q] = clone;
        link[cur] = clone;
      }
    }
    last = cur;
  }
  const head = new Int32Array(n + 1).fill(-1), nxt = new Int32Array(used);
  for (let v = 1; v < used; v++) {
    nxt[v] = head[len[v]];
    head[len[v]] = v;
  }
  let total = 0;
  for (let size = n; size > 0; size--) {
    for (let v = head[size]; v >= 0; v = nxt[v]) {
      const up = link[v];
      total += beat[v] * (len[v] - len[up]);
      if (up !== 0) {
        if (first[up] < 0) {
          first[up] = first[v];
          beat[up] = beat[v];
        } else {
          beat[up] = gcd(gcd(beat[up], beat[v]), first[up] - first[v]);
        }
      }
    }
  }
  return total;
}

console.log(String(totalBeat(data)));
