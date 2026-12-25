function sortedStarts(s) {
  const n = s.length, base = Math.max(n, 26) + 1;
  const rank = new Int32Array(n), keys = new Float64Array(n);
  for (let i = 0; i < n; i++) rank[i] = s.charCodeAt(i) - 97;
  for (let k = 1, r = 0; r < n - 1; k *= 2) {
    for (let i = 0; i < n; i++) keys[i] = (rank[i] * base + (i + k < n ? rank[i + k] + 1 : 0)) * n + i;
    keys.sort();
    r = -1;
    let last = -1;
    for (const key of keys) {
      const i = key % n, value = (key - i) / n;
      if (value !== last) {
        last = value;
        r++;
      }
      rank[i] = r;
    }
  }
  const order = new Int32Array(n), common = new Int32Array(Math.max(1, n - 1));
  for (let i = 0; i < n; i++) order[rank[i]] = i;
  for (let i = 0, h = 0; i < n; i++) {
    if (rank[i] === n - 1) {
      h = 0;
      continue;
    }
    const j = order[rank[i] + 1];
    while (i + h < n && j + h < n && s[i + h] === s[j + h]) h++;
    common[rank[i]] = h;
    if (h) h--;
  }
  const table = [common];
  for (let step = 1; 2 * step <= common.length; step *= 2) {
    const low = table[table.length - 1], high = new Int32Array(low.length - step);
    for (let i = 0; i < high.length; i++) high[i] = Math.min(low[i], low[i + step]);
    table.push(high);
  }
  const same = (i, j) => {
    const a = Math.min(rank[i], rank[j]), b = Math.max(rank[i], rank[j]);
    const h = 31 - Math.clz32(b - a);
    return Math.min(table[h][a], table[h][b - (1 << h)]);
  };
  return { common, same };
}

function framePairs(s) {
  const n = s.length;
  if (n === 1) return 0;
  const front = sortedStarts(s), back = sortedStarts([...s].reverse().join(""));
  let ways = 0, now = 0;
  const stack = [];
  for (const size of front.common) {
    let many = 1;
    while (stack.length && stack[stack.length - 1][0] >= size) {
      const [old, times] = stack.pop();
      now -= old * times;
      many += times;
    }
    stack.push([size, many]);
    now += size * many;
    ways += now;
  }
  for (let d = 1; d <= (n - 1) >> 1; d++) {
    let p = 0;
    while (p + d < n) {
      if (s[p] !== s[p + d]) {
        p += d;
        continue;
      }
      const ahead = front.same(p, p + d);
      const run = ahead + (p > 0 ? back.same(n - p, n - p - d) : 0);
      if (run > d) ways -= ((run - d) * (run - d + 1)) / 2;
      p = (Math.floor((p + ahead) / d) + 1) * d;
    }
  }
  return ways;
}

console.log(framePairs(require("fs").readFileSync(0, "utf8").trim()));
