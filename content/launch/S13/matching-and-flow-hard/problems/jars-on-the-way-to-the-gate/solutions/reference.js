const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A heap of [value, room, rooms], the largest value first.
class Heap {
  constructor() {
    this.a = [];
  }
  push(x) {
    const a = this.a;
    let v = a.length;
    a.push(x);
    while (v > 0 && a[(v - 1) >> 1][0] < x[0]) {
      a[v] = a[(v - 1) >> 1];
      v = (v - 1) >> 1;
    }
    a[v] = x;
  }
  pop() {
    const a = this.a;
    const first = a[0], x = a.pop();
    if (a.length === 0) return first;
    let v = 0;
    while (2 * v + 1 < a.length) {
      let c = 2 * v + 1;
      if (c + 1 < a.length && a[c + 1][0] > a[c][0]) c++;
      if (a[c][0] <= x[0]) break;
      a[v] = a[c];
      v = c;
    }
    a[v] = x;
    return first;
  }
}

// Rooms are 1..n and index 0 of each array is not used. Return one answer for each plan.
function withoutJar(parent, jars, chemists, plans) {
  const n = parent.length - 1;
  const short = jars.map((s, v) => chemists[v] - s);
  const rooms = new Array(n + 1).fill(1);
  const boss = parent.map((_, v) => v);
  const done = new Array(n + 1).fill(false);
  done[0] = true;
  const top = (v) => {
    while (boss[v] !== v) {
      boss[v] = boss[boss[v]];
      v = boss[v];
    }
    return v;
  };
  const heap = new Heap();
  for (let v = 1; v <= n; v++) heap.push([short[v], v, 1]);
  const lack = [0], size = [0], average = [];
  while (heap.a.length) {
    const [value, v, k] = heap.pop();
    if (boss[v] !== v || done[v] || rooms[v] !== k) continue;
    const up = top(parent[v]);
    if (done[up]) {
      done[v] = true;
      average.push(value);
      lack.push(lack[lack.length - 1] + short[v]);
      size.push(size[size.length - 1] + k);
    } else {
      boss[v] = up;
      rooms[up] += k;
      short[up] += short[v];
      heap.push([short[up] / rooms[up], up, rooms[up]]);
    }
  }
  return plans.map((t) => {
    let low = 0, high = average.length; // how many groups have an average above t
    while (low < high) {
      const mid = (low + high) >> 1;
      if (average[mid] > t) low = mid + 1;
      else high = mid;
    }
    return lack[low] - t * size[low];
  });
}

const n = data[0];
const parent = [0, 0, ...data.slice(2, 1 + n)];
const jars = [0, ...data.slice(1 + n, 1 + 2 * n)];
const chemists = [0, ...data.slice(1 + 2 * n, 1 + 3 * n)];
console.log(withoutJar(parent, jars, chemists, data.slice(1 + 3 * n)).join("\n"));
