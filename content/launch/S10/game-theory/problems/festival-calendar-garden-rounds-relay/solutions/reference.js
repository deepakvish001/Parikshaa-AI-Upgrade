const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// paths u[i] -> v[i]; s: start bed of each day; questions (l[j], r[j]).
function relayWinners(n, u, v, s, l, r) {
  const out = [];
  for (let i = 0; i <= n; i++) out.push([]);
  for (let i = 0; i < u.length; i++) out[u[i]].push(v[i]);
  const code = new Int32Array(n + 1);
  for (let bed = n; bed >= 1; bed--) {
    let both = 3;
    for (const x of out[bed]) both &= code[x];
    code[bed] = out[bed].length === 0 ? 2 : 3 ^ both;
  }
  const d = s.length;
  const day = s.map((x) => code[x]);
  const flips = new Int32Array(d + 1);
  for (let i = 0; i < d; i++) flips[i + 1] = flips[i] + (day[i] === 1 ? 1 : 0);
  const stop = new Int32Array(d + 1).fill(d);
  for (let i = d - 1; i >= 0; i--) stop[i] = day[i] === 0 || day[i] === 3 ? i : stop[i + 1];
  const answer = [];
  for (let j = 0; j < l.length; j++) {
    const first = l[j] - 1;
    let p = stop[first];
    let value = 0;
    if (p < r[j]) value = day[p] & 1;
    else p = r[j];
    answer.push((value + flips[p] - flips[first]) % 2 ? "1" : "0");
  }
  return answer.join("");
}

const [n, m, d, q] = data;
const u = [];
const v = [];
for (let i = 0; i < m; i++) {
  u.push(data[4 + 2 * i]);
  v.push(data[5 + 2 * i]);
}
const e = 4 + 2 * m;
const s = data.slice(e, e + d);
const l = [];
const r = [];
for (let i = 0; i < q; i++) {
  l.push(data[e + d + 2 * i]);
  r.push(data[e + d + 2 * i + 1]);
}
console.log(relayWinners(n, u, v, s, l, r));
