const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[j] is [1, l, r, c], [2, i, f] or [3, l, r]. Return the answers of the events of type 3.
function letterCounts(fines, events) {
  const n = fines.length;
  const high = new Int32Array(4 * n), second = new Int32Array(4 * n), ties = new Int32Array(4 * n), wait = new Int32Array(4 * n);
  const letters = new Float64Array(4 * n);
  const pull = (v) => {
    let a = 2 * v, b = 2 * v + 1;
    letters[v] = letters[a] + letters[b];
    if (high[a] < high[b]) {
      a = 2 * v + 1;
      b = 2 * v;
    }
    high[v] = high[a];
    if (high[a] === high[b]) {
      ties[v] = ties[a] + ties[b];
      second[v] = Math.max(second[a], second[b]);
    } else {
      ties[v] = ties[a];
      second[v] = Math.max(second[a], high[b]);
    }
  };
  const cap = (v, c, k) => {
    high[v] = c;
    letters[v] += k * ties[v];
    wait[v] += k;
  };
  const push = (v) => {
    const old = Math.max(high[2 * v], high[2 * v + 1]);
    for (let child = 2 * v; child <= 2 * v + 1; child++) if (high[child] === old) cap(child, high[v], wait[v]);
    wait[v] = 0;
  };
  const build = (v, lo, hi) => {
    if (lo === hi) {
      high[v] = fines[lo - 1];
      second[v] = -1;
      ties[v] = 1;
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
    pull(v);
  };
  const amnesty = (v, lo, hi, l, r, c) => {
    if (r < lo || hi < l || high[v] <= c) return;
    if (l <= lo && hi <= r && second[v] < c) {
      cap(v, c, 1);
      return;
    }
    push(v);
    const mid = (lo + hi) >> 1;
    amnesty(2 * v, lo, mid, l, r, c);
    amnesty(2 * v + 1, mid + 1, hi, l, r, c);
    pull(v);
  };
  const renew = (v, lo, hi, i, f) => {
    if (lo === hi) {
      high[v] = f;
      return;
    }
    push(v);
    const mid = (lo + hi) >> 1;
    if (i <= mid) renew(2 * v, lo, mid, i, f);
    else renew(2 * v + 1, mid + 1, hi, i, f);
    pull(v);
  };
  const total = (v, lo, hi, l, r) => {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) return letters[v];
    push(v);
    const mid = (lo + hi) >> 1;
    return total(2 * v, lo, mid, l, r) + total(2 * v + 1, mid + 1, hi, l, r);
  };
  build(1, 1, n);
  const out = [];
  for (const e of events) {
    if (e[0] === 1) amnesty(1, 1, n, e[1], e[2], e[3]);
    else if (e[0] === 2) renew(1, 1, n, e[1], e[2]);
    else out.push(total(1, 1, n, e[1], e[2]));
  }
  return out;
}

const n = data[0], q = data[1];
const fines = data.slice(2, 2 + n);
const events = [];
for (let at = 2 + n, j = 0; j < q; j++) {
  const len = data[at] === 1 ? 4 : 3;
  events.push(data.slice(at, at + len));
  at += len;
}
console.log(letterCounts(fines, events).join("\n"));
