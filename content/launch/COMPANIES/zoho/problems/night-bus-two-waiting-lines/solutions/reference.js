const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const SIZE = 1 << 16;

class Line {
  constructor() {
    this.tree = new Int32Array(SIZE + 1);
    this.total = 0;
  }
  change(i, d) {
    this.total += d;
    for (; i <= SIZE; i += i & -i) this.tree[i] += d;
  }
  upto(i) {
    let s = 0;
    for (; i; i &= i - 1) s += this.tree[i];
    return s;
  }
  kth(k) {
    let i = 0;
    for (let step = SIZE; step; step >>= 1) {
      if (i + step <= SIZE && this.tree[i + step] < k) {
        i += step;
        k -= this.tree[i];
      }
    }
    return i + 1;
  }
}

function push(heap, x) {
  let i = heap.length;
  while (i && heap[(i - 1) >> 1] > x) {
    heap[i] = heap[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  heap[i] = x;
}

function pop(heap) {
  const top = heap[0];
  const last = heap.pop();
  let i = 0;
  if (heap.length) {
    while (2 * i + 1 < heap.length) {
      let c = 2 * i + 1;
      if (c + 1 < heap.length && heap[c + 1] < heap[c]) c++;
      if (heap[c] >= last) break;
      heap[i] = heap[c];
      i = c;
    }
    heap[i] = last;
  }
  return top;
}

class BusDesk {
  constructor(n, w) {
    this.n = n;
    this.w = w;
    this.nextSeat = 1;
    this.freed = [];
    this.lines = [new Line(), new Line()];
    this.names = [""];
    this.senior = [0];
    this.seats = [0];
    this.state = [""];
    this.confirmed = 0;
    this.cancelled = 0;
  }

  waiting() {
    return this.lines[0].total + this.lines[1].total;
  }

  place(i) {
    const g = this.senior[i];
    return (g ? 0 : this.lines[1].total) + this.lines[g].upto(i);
  }

  book(name, old) {
    let seat = 0;
    if (this.freed.length) seat = pop(this.freed);
    else if (this.nextSeat <= this.n) seat = this.nextSeat++;
    else if (this.waiting() >= this.w) return "SOLD OUT";
    const i = this.names.length;
    this.names.push(name);
    this.senior.push(old);
    this.seats.push(seat);
    this.state.push(seat ? "C" : "W");
    if (seat) {
      this.confirmed++;
      return `CONFIRMED ${i} ${seat}`;
    }
    this.lines[old].change(i, 1);
    return `WAITING ${i} ${this.place(i)}`;
  }

  cancel(i) {
    if (i >= this.names.length) return "NOT FOUND";
    if (this.state[i] === "X") return "ALREADY CANCELLED";
    const before = this.state[i];
    this.state[i] = "X";
    this.cancelled++;
    if (before === "W") {
      this.lines[this.senior[i]].change(i, -1);
      return `CANCELLED ${i}`;
    }
    this.confirmed--;
    const seat = this.seats[i];
    if (!this.waiting()) {
      push(this.freed, seat);
      return `CANCELLED ${i}`;
    }
    const g = this.lines[1].total ? 1 : 0;
    const first = this.lines[g].kth(1);
    this.lines[g].change(first, -1);
    this.state[first] = "C";
    this.seats[first] = seat;
    this.confirmed++;
    return `CANCELLED ${i} MOVED ${first} ${seat}`;
  }

  status(i) {
    if (i >= this.names.length) return "NOT FOUND";
    if (this.state[i] === "C") return `CONFIRMED ${this.seats[i]}`;
    if (this.state[i] === "W") return `WAITING ${this.place(i)}`;
    return "CANCELLED";
  }

  at(k) {
    if (k > this.waiting()) return "NOBODY";
    const old = this.lines[1].total;
    const i = k <= old ? this.lines[1].kth(k) : this.lines[0].kth(k - old);
    return `${i} ${this.names[i]}`;
  }

  report() {
    return `${this.confirmed} ${this.waiting()} ${this.cancelled}`;
  }
}

let at = 0;
const next = () => data[at++];
const num = () => Number(next());
const [n, w, q] = [num(), num(), num()];
const desk = new BusDesk(n, w);
const out = [];
for (let i = 0; i < q; i++) {
  const command = next();
  if (command === "BOOK") {
    const name = next();
    out.push(desk.book(name, num()));
  } else if (command === "CANCEL") {
    out.push(desk.cancel(num()));
  } else if (command === "STATUS") {
    out.push(desk.status(num()));
  } else if (command === "AT") {
    out.push(desk.at(num()));
  } else {
    out.push(desk.report());
  }
}
console.log(out.join("\n"));
