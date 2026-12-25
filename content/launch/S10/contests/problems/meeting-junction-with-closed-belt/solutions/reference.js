const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function meetingJunctions(n, q, par, w, v, u) {
  const sz = new Int32Array(n + 1).fill(1);
  const tin = new Int32Array(n + 1);
  const slot = new Int32Array(n + 1);
  const order = new Int32Array(n);
  for (let i = n; i > 1; i--) sz[par[i]] += sz[i];
  slot[1] = 1;
  order[0] = 1;
  for (let i = 2; i <= n; i++) {
    tin[i] = slot[par[i]];
    slot[par[i]] += sz[i];
    slot[i] = tin[i] + 1;
    order[tin[i]] = i;
  }
  const pref = new Array(n + 1).fill(0);
  for (let t = 0; t < n; t++) pref[t + 1] = pref[t] + w[order[t]];
  const up = [Int32Array.from(par)];
  for (let j = 1; 1 << j <= n; j++) {
    const last = up[j - 1];
    up.push(last.map((a) => last[a]));
  }
  const answers = [];
  for (let k = 0; k < q; k++) {
    const top = v[k];
    const shut = u[k];
    const lost = shut ? pref[tin[shut] + sz[shut]] - pref[tin[shut]] : 0;
    const total = pref[tin[top] + sz[top]] - pref[tin[top]] - lost;
    if (total === 0) {
      answers.push(top);
      continue;
    }
    let target = pref[tin[top]] + Math.floor(total / 2) + 1;
    if (shut && target > pref[tin[shut]]) target += lost;
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (pref[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    let x = order[lo - 1];
    const small = (a) => {
      let held = pref[tin[a] + sz[a]] - pref[tin[a]];
      if (shut && tin[a] <= tin[shut] && tin[shut] < tin[a] + sz[a]) held -= lost;
      return 2 * held <= total;
    };
    if (small(x)) {
      for (let j = up.length - 1; j >= 0; j--) {
        const a = up[j][x];
        if (a && small(a)) x = a;
      }
      x = par[x];
    }
    answers.push(x);
  }
  return answers;
}

const n = data[0];
const q = data[1];
const par = [0, 0, ...data.slice(2, n + 1)];
const w = [0, ...data.slice(n + 1, 2 * n + 1)];
const v = [];
const u = [];
for (let k = 0; k < q; k++) {
  v.push(data[2 * n + 1 + 2 * k]);
  u.push(data[2 * n + 2 + 2 * k]);
}
console.log(meetingJunctions(n, q, par, w, v, u).join("\n"));
