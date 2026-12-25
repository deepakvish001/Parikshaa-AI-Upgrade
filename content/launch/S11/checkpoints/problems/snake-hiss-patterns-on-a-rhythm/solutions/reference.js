const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function common2(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}
// s: the recording; ks: the rhythms. Return one count for each.
function rhythmCounts(s, ks) {
  const n = s.length;
  const nxt = [new Map()], link = [-1], length = [0], place = [-1], common = [0], times = [0];
  const state = (size, edges, up) => {
    nxt.push(edges);
    link.push(up);
    length.push(size);
    place.push(-1);
    common.push(0);
    times.push(0);
    return length.length - 1;
  };
  let last = 0;
  for (let i = 0; i < n; i++) {
    const ch = s[i];
    const cur = state(length[last] + 1, new Map(), 0);
    place[cur] = i;
    times[cur] = 1;
    let p = last;
    while (p >= 0 && !nxt[p].has(ch)) {
      nxt[p].set(ch, cur);
      p = link[p];
    }
    if (p >= 0) {
      const x = nxt[p].get(ch);
      if (length[x] === length[p] + 1) {
        link[cur] = x;
      } else {
        const y = state(length[p] + 1, new Map(nxt[x]), link[x]);
        while (p >= 0 && nxt[p].get(ch) === x) {
          nxt[p].set(ch, y);
          p = link[p];
        }
        link[x] = y;
        link[cur] = y;
      }
    }
    last = cur;
  }
  const order = [];
  for (let v = 1; v < length.length; v++) order.push(v);
  order.sort((a, b) => length[b] - length[a]);
  const total = new Array(n + 1).fill(0);
  for (const v of order) {
    const up = link[v];
    if (times[v] > 1) total[common[v]] += length[v] - length[up];
    if (up) {
      if (place[up] < 0) {
        place[up] = place[v];
        common[up] = common[v];
      } else {
        common[up] = common2(common2(common[up], common[v]), Math.abs(place[up] - place[v]));
      }
      times[up] += times[v];
    }
  }
  const memo = new Map();
  return ks.map((k) => {
    if (!memo.has(k)) {
      let sum = 0;
      for (let m = k; m <= n; m += k) sum += total[m];
      memo.set(k, sum);
    }
    return memo.get(k);
  });
}

const q = Number(data[1]);
console.log(rhythmCounts(data[0], data.slice(2, 2 + q).map(Number)).join("\n"));
