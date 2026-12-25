const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// The only tool you may use.
class MessQueue {
  constructor() {
    this.items = new Array(4096);
    this.head = 0;
    this.count = 0;
  }
  push(x) {
    this.items[(this.head + this.count++) % 4096] = x;
  }
  pop() {
    const x = this.items[this.head];
    this.head = (this.head + 1) % 4096;
    this.count--;
    return x;
  }
  front() {
    return this.items[this.head];
  }
  size() {
    return this.count;
  }
}

class MyStack {
  constructor() {
    this.q = new MessQueue();
  }
  push(x) {
    this.q.push(x);
    for (let k = this.q.size() - 1; k > 0; k--) this.q.push(this.q.pop());
  }
  pop() {
    return this.q.size() ? this.q.pop() : -1;
  }
  top() {
    return this.q.size() ? this.q.front() : -1;
  }
  empty() {
    return this.q.size() === 0;
  }
}

const stack = new MyStack();
const out = [];
let i = 1;
for (let k = Number(data[0]); k > 0; k--) {
  const word = data[i++];
  if (word === "push") stack.push(Number(data[i++]));
  else if (word === "pop") out.push(stack.pop());
  else if (word === "top") out.push(stack.top());
  else out.push(stack.empty() ? "yes" : "no");
}
console.log(out.join("\n"));
