// One stack class for any kind of item; JavaScript arrays hold anything.
class Stack {
  constructor() {
    this.items = [];
  }
  push(item) {
    this.items.push(item);
  }
  pop() {
    return this.items.pop();
  }
  empty() {
    return this.items.length === 0;
  }
  size() {
    return this.items.length;
  }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const nums = new Stack();
const words = new Stack();
const out = [];
for (let i = 1; i <= q; i++) {
  const parts = lines[i].trim().split(" ");
  const op = parts[0];
  if (op === "pushn") nums.push(Number(parts[1]));
  else if (op === "pushw") words.push(parts[1]);
  else if (op === "popn") out.push(nums.empty() ? "EMPTY" : String(nums.pop()));
  else if (op === "popw") out.push(words.empty() ? "EMPTY" : words.pop());
  else out.push(`${nums.size()} ${words.size()}`);
}
process.stdout.write(out.join("\n") + "\n");
