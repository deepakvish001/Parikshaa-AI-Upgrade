const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function boothTimes(d, k, m, r, a, s, w) {
  const n = a.length;
  const out = new Array(n).fill(-1);
  const lines = [[], []];
  const head = [0, 0];
  let now = 0;
  let run = 0;
  let cast = 0;
  let nxt = 0;
  while (true) {
    while (nxt < n && a[nxt] <= now) {
      lines[s[nxt]].push(nxt);
      nxt++;
    }
    for (let t = 0; t < 2; t++) {
      while (head[t] < lines[t].length && a[lines[t][head[t]]] + w[lines[t][head[t]]] < now) head[t]++;
    }
    const rest = head[0] < lines[0].length;
    const old = head[1] < lines[1].length;
    if (!old && !rest) {
      if (nxt === n) return out;
      now = a[nxt];
      continue;
    }
    let who;
    if (old && (!rest || run < k)) {
      who = lines[1][head[1]++];
      run++;
    } else {
      who = lines[0][head[0]++];
      run = 0;
    }
    cast++;
    now += d;
    out[who] = now;
    if (cast % m === 0) now += r;
  }
}

const [n, d, k, m, r] = data;
const a = [];
const s = [];
const w = [];
for (let i = 0; i < n; i++) {
  a.push(data[5 + 3 * i]);
  s.push(data[6 + 3 * i]);
  w.push(data[7 + 3 * i]);
}
console.log(boothTimes(d, k, m, r, a, s, w).join(" "));
