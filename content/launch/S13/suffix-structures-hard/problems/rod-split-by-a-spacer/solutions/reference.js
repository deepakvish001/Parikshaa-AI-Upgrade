const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// State 0 is the empty pattern. The ends of state v get the places start[v] .. start[v] + weight[v] - 1
// in one common order; place[i] is the place of the prefix that ends at bead i.
function buildSam(s) {
  const n = s.length;
  const nxt = new Int32Array((2 * n + 2) * 28);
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
    while (p >= 0 && nxt[p * 28 + c] === 0) {
      nxt[p * 28 + c] = cur;
      p = link[p];
    }
    if (p >= 0) {
      const q = nxt[p * 28 + c];
      if (len[q] === len[p] + 1) {
        link[cur] = q;
      } else {
        const clone = states++;
        len[clone] = len[p] + 1;
        link[clone] = link[q];
        nxt.copyWithin(clone * 28, q * 28, q * 28 + 28);
        while (p >= 0 && nxt[p * 28 + c] === q) {
          nxt[p * 28 + c] = clone;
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

// gap[p]: length of the common ending of the prefixes at positions p - 1 and p.
function gaps(a, n) {
  const gap = new Int32Array(n);
  for (let v = 1; v < a.states; v++) if (a.start[v] !== a.start[a.link[v]]) gap[a.start[v]] = a.len[a.link[v]];
  return gap;
}

// Return the largest |X| + |Y|.
function longestRod(s, t, g) {
  const n = s.length;
  const m = t.length;
  const total = n + m + 2;
  const one = buildSam("|" + s + "{" + t);
  const two = buildSam([...(s + "{" + t + "|")].reverse().join(""));
  const gap = gaps(one, total);
  const first = new Uint8Array(total); // does this position of the second order belong to s?
  const at = new Int32Array(total).fill(-1); // the second position of the point at each first position
  for (let i = 0; i <= n; i++) {
    at[one.place[i]] = two.place[total - 1 - i];
    first[two.place[total - 1 - i]] = 1;
  }
  for (let j = 0; j <= m - g; j++) at[one.place[n + 1 + j]] = two.place[m - g - j];
  const points = new Int32Array(total);
  const depth = new Int32Array(total); // depth[p]: common ending of points p - 1 and p
  let size = 0;
  for (let p = 0, low = total; p < total; p++) {
    low = Math.min(low, gap[p]);
    if (at[p] < 0) continue;
    points[size] = at[p];
    depth[size++] = low;
    low = total;
  }
  const table = [gaps(two, total)]; // range minimum over the second order
  for (let w = 1; 2 * w <= total; w *= 2) {
    const old = table[table.length - 1];
    const row = new Int32Array(total - 2 * w + 1);
    for (let i = 0; i < row.length; i++) row[i] = Math.min(old[i], old[i + w]);
    table.push(row);
  }
  const left = new Int32Array(size); // tree of the cuts, the smallest depth on top
  const right = new Int32Array(size);
  const stack = [];
  for (let p = 1; p < size; p++) {
    while (stack.length && depth[stack[stack.length - 1]] > depth[p]) left[p] = stack.pop();
    if (stack.length) right[stack[stack.length - 1]] = p;
    stack.push(p);
  }
  const before = new Int32Array(total);
  const after = new Int32Array(total);
  const common = new Int32Array(total);
  let best = 0;
  const jobs = [[0, size, stack[0]]];
  while (jobs.length) {
    let [lo, hi, p] = jobs.pop();
    let last = -1;
    for (const b of points.slice(lo, hi).sort()) {
      before[b] = last;
      if (last >= 0) {
        after[last] = b;
        const k = 31 - Math.clz32(b - last);
        common[b] = Math.min(table[k][last + 1], table[k][b + 1 - (1 << k)]);
      }
      last = b;
    }
    after[last] = -1;
    while (p) {
      const small = p - lo <= hi - p;
      const x = small ? lo : p;
      const y = small ? p : hi;
      const inner = small ? left[p] : right[p];
      const outer = small ? right[p] : left[p];
      const d = depth[p];
      if (small) lo = p;
      else hi = p;
      for (let i = x; i < y; i++) {
        const r = points[i];
        const a = before[r];
        const b = after[r];
        if (a >= 0) {
          after[a] = b;
          if (first[a] !== first[r]) best = Math.max(best, d + common[r]);
        }
        if (b >= 0) {
          before[b] = a;
          if (first[b] !== first[r]) best = Math.max(best, d + common[b]);
          common[b] = Math.min(common[b], common[r]);
        }
      }
      if (inner) jobs.push([x, y, inner]);
      p = outer;
    }
  }
  return best;
}

console.log(longestRod(data[0], data[1], Number(data[2])));
