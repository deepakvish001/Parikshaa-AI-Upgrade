const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function makeHeap() {
  const a = [];
  const less = (x, y) => x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]);
  return {
    a,
    push(x) {
      let i = a.length;
      a.push(x);
      while (i > 0 && less(x, a[(i - 1) >> 1])) {
        a[i] = a[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      a[i] = x;
    },
    pop() {
      const top = a[0];
      const x = a.pop();
      if (a.length) {
        let i = 0;
        while (2 * i + 1 < a.length) {
          let k = 2 * i + 1;
          if (k + 1 < a.length && less(a[k + 1], a[k])) k++;
          if (!less(a[k], x)) break;
          a[i] = a[k];
          i = k;
        }
        a[i] = x;
      }
      return top;
    },
  };
}

// speed[j] is for counter j (from 0 here). Return [last finish, busiest counter from 1].
function billingDay(c, speed, arrive, items) {
  const idle = makeHeap();
  const busy = makeHeap();
  for (let j = 0; j < c; j++) idle.push([speed[j], j]);
  const served = new Int32Array(c);
  let now = 0;
  let last = 0;
  for (let i = 0; i < arrive.length; i++) {
    now = Math.max(now, arrive[i]);
    if (!idle.a.length) now = Math.max(now, busy.a[0][0]);
    while (busy.a.length && busy.a[0][0] <= now) {
      const j = busy.pop()[1];
      idle.push([speed[j], j]);
    }
    const j = idle.pop()[1];
    const end = now + items[i] * speed[j];
    busy.push([end, j]);
    served[j]++;
    last = Math.max(last, end);
  }
  let best = 0;
  for (let j = 1; j < c; j++) if (served[j] > served[best]) best = j;
  return [last, best + 1];
}

const c = data[0];
const n = data[1];
const speed = data.slice(2, c + 2);
const arrive = [];
const items = [];
for (let i = 0; i < n; i++) {
  arrive.push(data[c + 2 + 2 * i]);
  items.push(data[c + 3 + 2 * i]);
}
console.log(billingDay(c, speed, arrive, items).join(" "));
