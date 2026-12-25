const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[j] is [1, l, r] or [2, k]. Return the answers of the events of type 2.
function kthOnShelf(n, events) {
  const ROOM = 1 << 22;
  const L = new Int32Array(ROOM), R = new Int32Array(ROOM), on = new Int32Array(ROOM);
  const mark = new Uint8Array(ROOM);
  let used = 0;
  const make = (length) => {
    on[++used] = length;
    return used;
  };
  const flip = (v, lo, hi, l, r) => {
    if (l <= lo && hi <= r) {
      mark[v] ^= 1;
      on[v] = hi - lo + 1 - on[v];
      return;
    }
    const mid = lo + ((hi - lo) >> 1);
    if (l <= mid) {
      if (!L[v]) L[v] = make(mid - lo + 1);
      flip(L[v], lo, mid, l, r);
    }
    if (r > mid) {
      if (!R[v]) R[v] = make(hi - mid);
      flip(R[v], mid + 1, hi, l, r);
    }
    const inside = (L[v] ? on[L[v]] : mid - lo + 1) + (R[v] ? on[R[v]] : hi - mid);
    on[v] = mark[v] ? hi - lo + 1 - inside : inside;
  };
  const root = make(n);
  const out = [];
  for (const e of events) {
    if (e[0] === 1) {
      flip(root, 1, n, e[1], e[2]);
      continue;
    }
    let k = e[1], v = root, lo = 1, hi = n, turned = 0;
    if (k > on[root]) {
      out.push(-1);
      continue;
    }
    while (v && lo < hi) {
      turned ^= mark[v];
      const mid = lo + ((hi - lo) >> 1);
      let left = L[v] ? on[L[v]] : mid - lo + 1;
      if (turned) left = mid - lo + 1 - left;
      if (k <= left) {
        v = L[v];
        hi = mid;
      } else {
        k -= left;
        v = R[v];
        lo = mid + 1;
      }
    }
    out.push(lo + k - 1);
  }
  return out;
}

const n = data[0], q = data[1];
const events = [];
for (let at = 2, j = 0; j < q; j++) {
  const len = data[at] === 1 ? 3 : 2;
  events.push(data.slice(at, at + len));
  at += len;
}
console.log(kthOnShelf(n, events).join("\n"));
