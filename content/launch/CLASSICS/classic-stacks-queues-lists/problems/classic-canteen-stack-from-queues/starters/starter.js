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
    // TODO: your code here
  }
  pop() {
    // TODO: your code here
    return -1;
  }
  top() {
    // TODO: your code here
    return -1;
  }
  empty() {
    // TODO: your code here
    return true;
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
