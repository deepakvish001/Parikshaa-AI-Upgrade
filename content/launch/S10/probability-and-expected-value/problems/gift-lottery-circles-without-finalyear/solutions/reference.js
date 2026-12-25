const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const M = 998244353;
const mul = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;

// to[i] and the students are numbered from 1; to[0] is unused.
function freeCircles(to, s) {
  const n = to.length - 1;
  const taken = new Uint8Array(n + 1);
  const done = new Uint8Array(n + 1);
  for (let i = 1; i <= n; i++) taken[to[i]] = 1;
  let chains = 0;
  let clean = 0;
  let closed = 0;
  for (let start = 1; start <= n; start++) {
    if (taken[start]) continue;
    let mark = false;
    for (let at = start; at; at = to[at]) {
      done[at] = 1;
      mark = mark || s[at - 1] === "1";
    }
    chains++;
    if (!mark) clean++;
  }
  for (let start = 1; start <= n; start++) {
    if (done[start]) continue;
    let mark = false;
    for (let at = start; !done[at]; at = to[at]) {
      done[at] = 1;
      mark = mark || s[at - 1] === "1";
    }
    if (!mark) closed++;
  }
  const inv = new Array(n + 1).fill(1);
  for (let i = 2; i <= n; i++) inv[i] = mul(M - Math.floor(M / i), inv[M % i]);
  let answer = closed;
  for (let i = chains - clean + 1; i <= chains; i++) answer = (answer + inv[i]) % M;
  return answer;
}

const n = Number(data[0]);
console.log(freeCircles([0, ...data.slice(1, n + 1).map(Number)], data[n + 1]));
