const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// links are [u, v, l, r]. Return the online minutes of satellites 1..n.
function minutesOnline(n, t, gateways, links) {
  const cuts = [...new Set([1, t + 1, ...links.map((x) => x[2]), ...links.map((x) => x[3] + 1)])].sort((a, b) => a - b);
  const pieces = cuts.length - 1;
  const lower = (x) => {
    let lo = 0, hi = cuts.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cuts[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const parts = Array.from({ length: 4 * pieces }, () => []);
  const place = (i, lo, hi, a, b, link) => {
    if (b <= lo || hi <= a) return;
    if (a <= lo && hi <= b) {
      parts[i].push(link);
      return;
    }
    const mid = (lo + hi) >> 1;
    place(2 * i, lo, mid, a, b, link);
    place(2 * i + 1, mid, hi, a, b, link);
  };
  for (const link of links) place(1, 0, pieces, lower(link[2]), lower(link[3] + 1), link);
  const up = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1), home = new Int32Array(n + 1);
  const credit = new Array(n + 1).fill(0);
  for (let i = 0; i <= n; i++) up[i] = i;
  for (const g of gateways) home[g] = 1;
  let clock = 0;
  const root = (x) => {
    while (up[x] !== x) x = up[x];
    return x;
  };
  const walk = (i, lo, hi) => {
    const done = [];
    for (const [u, v] of parts[i]) {
      let a = root(u), b = root(v);
      if (a === b) continue;
      if (size[a] < size[b]) [a, b] = [b, a];
      const old = home[a], child = home[b];
      const both = old | child;
      credit[a] += (old - both) * clock;
      credit[b] += (child - both) * clock - credit[a];
      up[b] = a;
      size[a] += size[b];
      home[a] = both;
      done.push([a, b, old]);
    }
    if (hi - lo === 1) {
      clock += cuts[hi] - cuts[lo];
    } else {
      const mid = (lo + hi) >> 1;
      walk(2 * i, lo, mid);
      walk(2 * i + 1, mid, hi);
    }
    for (let j = done.length - 1; j >= 0; j--) {
      const [a, b, old] = done[j];
      const both = home[a];
      credit[b] += credit[a] + (both - home[b]) * clock;
      credit[a] += (both - old) * clock;
      up[b] = b;
      size[a] -= size[b];
      home[a] = old;
    }
  };
  walk(1, 0, pieces);
  const answer = [];
  for (let x = 1; x <= n; x++) answer.push(credit[x] + home[x] * clock);
  return answer;
}

const [n, m, s, t] = data;
const gateways = data.slice(4, 4 + s);
const links = [];
for (let i = 0; i < m; i++) links.push(data.slice(4 + s + 4 * i, 8 + s + 4 * i));
console.log(minutesOnline(n, t, gateways, links).join(" "));
