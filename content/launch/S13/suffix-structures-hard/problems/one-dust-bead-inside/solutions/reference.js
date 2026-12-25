const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// State 0 is the empty pattern. The ends of state v get the places start[v] .. start[v] + weight[v] - 1
// in one common order; place[i] is the place of the prefix that ends at bead i.
function buildSam(s) {
  const n = s.length;
  const nxt = new Int32Array((2 * n + 2) * 26);
  const len = new Int32Array(2 * n + 2);
  const link = new Int32Array(2 * n + 2);
  const ends = new Int32Array(n);
  let states = 1;
  let last = 0;
  link[0] = -1;
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    const cur = states++;
    let p = last;
    len[cur] = i + 1;
    while (p >= 0 && nxt[p * 26 + c] === 0) {
      nxt[p * 26 + c] = cur;
      p = link[p];
    }
    if (p >= 0) {
      const q = nxt[p * 26 + c];
      if (len[q] === len[p] + 1) {
        link[cur] = q;
      } else {
        const clone = states++;
        len[clone] = len[p] + 1;
        link[clone] = link[q];
        nxt.copyWithin(clone * 26, q * 26, q * 26 + 26);
        while (p >= 0 && nxt[p * 26 + c] === q) {
          nxt[p * 26 + c] = clone;
          p = link[p];
        }
        link[q] = clone;
        link[cur] = clone;
      }
    }
    ends[i] = cur;
    last = cur;
  }
  const from = new Int32Array(n + 2);
  for (let v = 0; v < states; v++) from[len[v] + 1]++;
  for (let i = 1; i <= n + 1; i++) from[i] += from[i - 1];
  const order = new Int32Array(states);
  for (let v = 0; v < states; v++) order[from[len[v]]++] = v;
  const weight = new Int32Array(states);
  const start = new Int32Array(states);
  for (const v of ends) weight[v] = 1;
  const free = weight.slice();
  for (let i = states - 1; i > 0; i--) weight[link[order[i]]] += weight[order[i]];
  for (let i = 1; i < states; i++) {
    const v = order[i];
    const up = link[v];
    start[v] = free[up];
    free[up] += weight[v];
    free[v] += start[v];
  }
  return { states, nxt, len, link, weight, start, place: ends.map((v) => start[v]) };
}

// Move over the first order. An event at x is [lo, hi, design, sign]; its points have a second place in lo .. hi - 1.
function sweep(points, events, answer) {
  const n = points.length;
  const tree = new Int32Array(n + 1);
  for (let x = 0; x <= n; x++) {
    const list = events[x];
    for (let e = 0; e < list.length; e += 4) {
      let inside = 0;
      for (let i = list[e + 1]; i; i &= i - 1) inside += tree[i];
      for (let i = list[e]; i; i &= i - 1) inside -= tree[i];
      answer[list[e + 2]] += list[e + 3] * inside;
    }
    if (x < n && points[x] >= 0) for (let i = points[x] + 1; i <= n; i += i & -i) tree[i]++;
  }
}

// Return the number of places with a dusty copy for each design.
function dustPlaces(s, designs) {
  const n = s.length;
  const a = buildSam(s);
  const b = buildSam([...s].reverse().join(""));
  // Point e: a prefix ends before bead e, and a suffix starts at bead e (touch) or at bead e + 1 (gap).
  const touch = new Int32Array(n).fill(-1);
  const gap = new Int32Array(n).fill(-1);
  for (let e = 1; e < n; e++) {
    touch[a.place[e - 1]] = b.place[n - 1 - e];
    if (e + 1 < n) gap[a.place[e - 1]] = b.place[n - 2 - e];
  }
  const one = Array.from({ length: n + 1 }, () => []);
  const two = Array.from({ length: n + 1 }, () => []);
  designs.forEach((p, k) => {
    const many = p.length;
    const front = new Int32Array(many + 1); // states of the prefixes of p
    const back = new Int32Array(many + 1); // states of the suffixes of p
    for (let j = 1; j <= many; j++) {
      front[j] = a.nxt[front[j - 1] * 26 + p.charCodeAt(j - 1) - 97];
      if (!front[j]) break;
    }
    for (let j = 1; j <= many; j++) {
      back[j] = b.nxt[back[j - 1] * 26 + p.charCodeAt(many - j) - 97];
      if (!back[j]) break;
    }
    for (let j = 1; j < many; j++) {
      let u = front[j];
      const w = back[many - j];
      if (!u || !w) continue;
      const lo = b.start[w];
      const hi = lo + b.weight[w];
      one[a.start[u]].push(lo, hi, k, -1);
      one[a.start[u] + a.weight[u]].push(lo, hi, k, 1);
      u = front[j + 1];
      if (j + 1 < many && u) {
        two[a.start[u]].push(lo, hi, k, 1);
        two[a.start[u] + a.weight[u]].push(lo, hi, k, -1);
      }
    }
  });
  const answer = designs.map(() => 0);
  sweep(gap, one, answer);
  sweep(touch, two, answer);
  return answer;
}

console.log(dustPlaces(data[0], data.slice(2)).join("\n"));
