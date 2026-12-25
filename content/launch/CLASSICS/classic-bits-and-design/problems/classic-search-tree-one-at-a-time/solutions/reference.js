const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Node i has number value[i] and children left[i], right[i] (0 = none). Root is 1.
class BookCursor {
  constructor(value, left, right) {
    this.value = value;
    this.left = left;
    this.right = right;
    this.path = [];
    this.pushLeft(1);
  }
  pushLeft(node) {
    while (node) {
      this.path.push(node);
      node = this.left[node];
    }
  }
  hasNext() {
    return this.path.length > 0;
  }
  next() {
    if (this.path.length === 0) return -1;
    const node = this.path.pop();
    this.pushLeft(this.right[node]);
    return this.value[node];
  }
}

const n = Number(data[0]);
const q = Number(data[1]);
const value = [0];
const left = [0];
const right = [0];
for (let i = 0; i < n; i++) {
  value.push(Number(data[2 + 3 * i]));
  left.push(Number(data[3 + 3 * i]));
  right.push(Number(data[4 + 3 * i]));
}
const cursor = new BookCursor(value, left, right);
const out = [];
for (let k = 0; k < q; k++) {
  if (data[2 + 3 * n + k] === "h") out.push(cursor.hasNext() ? 1 : 0);
  else out.push(cursor.next());
}
console.log(out.join("\n"));
