const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const heapItems = [];
function heapPush(x) {
  let i = heapItems.length;
  heapItems.push(x);
  while (i > 0 && heapItems[(i - 1) >> 1][0] < x[0]) {
    heapItems[i] = heapItems[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heapItems[i] = x;
}
function heapPop() {
  const x = heapItems.pop();
  if (!heapItems.length) return;
  let i = 0;
  while (2 * i + 1 < heapItems.length) {
    let c = 2 * i + 1;
    if (c + 1 < heapItems.length && heapItems[c + 1][0] > heapItems[c][0]) c++;
    if (heapItems[c][0] <= x[0]) break;
    heapItems[i] = heapItems[c];
    i = c;
  }
  heapItems[i] = x;
}

// a[1..n] are the points, a[0] is unused. Return the first mover's lead.
function bestLead(n, k, a) {
  const best = new Array(n + 2).fill(0);
  const second = new Array(n + 2).fill(0);
  const head = new Int32Array(n + 1);
  const nxt = new Int32Array(n + 1);
  for (let i = n; i >= 1; i--) {
    const late = i < n && second[i + 1] > best[i + 1];
    if (i < n && !late) heapPush([a[i + 1] - best[i + 1], i + 1]);
    while (heapItems.length && heapItems[0][1] > i + k) heapPop();
    let first = -Infinity, other = -Infinity, source = 0;
    const offer = (value, j) => {
      if (value > first) {
        if (j !== source) other = first;
        first = value;
        source = j;
      } else if (j !== source && value > other) {
        other = value;
      }
    };
    if (heapItems.length) {
      const top = heapItems[0];
      heapPop();
      offer(top[0], top[1]);
      while (heapItems.length && heapItems[0][1] > i + k) heapPop();
      if (heapItems.length) offer(heapItems[0][0], heapItems[0][1]);
      heapPush(top);
    }
    for (let j = head[i]; j; j = nxt[j]) offer(a[j] - second[j], j);
    if (late) heapPush([a[i + 1] - best[i + 1], i + 1]);
    if (first === -Infinity) continue;
    best[i] = first;
    second[i] = other === -Infinity ? 0 : other;
    const before = 2 * i - source;
    if (before >= 1) {
      nxt[i] = head[before];
      head[before] = i;
    }
  }
  return best[1];
}

const n = data[0];
const k = data[1];
const a = [0, ...data.slice(2)];
console.log(String(bestLead(n, k, a)));
