const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function makePlan(n, lo, hi, prefix, fee, tie) {
  const best = new Float64Array(n + 1);
  const count = new Float64Array(n + 1);
  const base = new Float64Array(n + 1);
  const came = new Int32Array(n + 1).fill(-1);
  const window = new Int32Array(n + 1);
  let head = 0;
  let tail = 0;
  for (let i = 1; i <= n; i++) {
    const j = i - lo;
    if (j >= 0) {
      while (tail > head) {
        const t = window[tail - 1];
        if (base[t] < base[j] || (base[t] === base[j] && tie * count[t] >= tie * count[j])) tail--;
        else break;
      }
      window[tail++] = j;
    }
    let score = best[i - 1];
    let used = count[i - 1];
    if (tail > head && window[head] < i - hi) head++;
    if (tail > head) {
      const t = window[head];
      const take = base[t] + prefix[i] - fee;
      if (take > score || (take === score && tie * (count[t] + 1) < tie * used)) {
        score = take;
        used = count[t] + 1;
        came[i] = t;
      }
    }
    best[i] = score;
    count[i] = used;
    base[i] = score - prefix[i];
  }
  const spells = [];
  for (let i = n; i > 0; ) {
    if (came[i] < 0) i--;
    else {
      spells.push([came[i], i]);
      i = came[i];
    }
  }
  return spells.reverse();
}

function splicePlans(n, k, few, many) {
  const extra = k - few.length;
  if (extra === 0) return few;
  if (many.length === k) return many;
  for (let i = 0; i < few.length; i++) {
    const t = i + extra;
    if (t < many.length && few[i][0] <= many[t][0] && many[t][1] <= few[i][1]) {
      return many.slice(0, t).concat([[many[t][0], few[i][1]]], few.slice(i + 1));
    }
  }
  const busy = new Uint8Array(n + 1);
  const doneFew = new Int32Array(n + 1);
  const doneMany = new Int32Array(n + 1);
  for (const [plan, done] of [[few, doneFew], [many, doneMany]]) {
    for (const [s, e] of plan) {
      done[e]++;
      for (let d = s + 1; d < e; d++) busy[d] = 1;
    }
  }
  let x = 0;
  let y = 0;
  for (let v = 0; v <= n; v++) {
    x += doneFew[v];
    y += doneMany[v];
    if (!busy[v] && y - x === extra) return many.slice(0, y).concat(few.slice(x));
  }
  return few;
}

// a is indexed from 0. Return [total, spells] with days from 1; [-1, []] if k spells do not fit.
function hireSpells(n, k, lo, hi, a) {
  if (k * lo > n) return [-1, []];
  const prefix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + a[i];
  let low = -100000000;
  let high = 100000000;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (makePlan(n, lo, hi, prefix, mid, 1).length <= k) high = mid;
    else low = mid + 1;
  }
  const chosen = splicePlans(n, k, makePlan(n, lo, hi, prefix, low, 1), makePlan(n, lo, hi, prefix, low, -1));
  let total = 0;
  for (const [s, e] of chosen) total += prefix[e] - prefix[s];
  return [total, chosen.map(([s, e]) => [s + 1, e])];
}

const [n, k, lo, hi] = data;
const [total, spells] = hireSpells(n, k, lo, hi, data.slice(4, 4 + n));
console.log([String(total), ...spells.map(([s, e]) => s + " " + e)].join("\n"));
