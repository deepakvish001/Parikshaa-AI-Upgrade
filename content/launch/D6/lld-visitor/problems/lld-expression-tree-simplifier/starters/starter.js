class Expr {
  number() {
    return -1;
  }
}

class Num extends Expr {
  constructor(value) {
    super();
    this.value = value;
  }

  number() {
    return this.value;
  }

  accept(visitor) {
    return visitor.visitNum(this);
  }

  toString() {
    return String(this.value);
  }
}

class Var extends Expr {
  constructor(name) {
    super();
    this.name = name;
  }

  accept(visitor) {
    return visitor.visitVar(this);
  }

  toString() {
    return this.name;
  }
}

class Add extends Expr {
  constructor(left, right) {
    super();
    this.left = left;
    this.right = right;
  }

  accept(visitor) {
    return visitor.visitAdd(this);
  }

  toString() {
    return `(${this.left}+${this.right})`;
  }
}

class Mul extends Expr {
  constructor(left, right) {
    super();
    this.left = left;
    this.right = right;
  }

  accept(visitor) {
    return visitor.visitMul(this);
  }

  toString() {
    return `(${this.left}*${this.right})`;
  }
}

class Rebuild {
  visitNum(node) {
    return node; // TODO
  }

  visitVar(node) {
    return node;
  }

  visitAdd(node) {
    return node;
  }

  visitMul(node) {
    return node;
  }
}

class Replace extends Rebuild {
  constructor(name, expr) {
    super();
  }
}

class Simplify extends Rebuild {}

// ---- The program around your classes. ----
class Raise extends Rebuild {
  constructor(step) {
    super();
    this.step = step;
  }

  visitNum(node) {
    return new Num(node.value + this.step);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const saved = new Map();
for (const row of rows.slice(1)) {
  const [name, s, a, b] = row.trim().split(" ");
  const old = saved.get(s);
  if (name === "num") saved.set(s, new Num(Number(a)));
  else if (name === "var") saved.set(s, new Var(a));
  else if (name === "add") saved.set(s, new Add(saved.get(a), saved.get(b)));
  else if (name === "mul") saved.set(s, new Mul(saved.get(a), saved.get(b)));
  else if (name === "show") out.push(String(old));
  else {
    let result;
    if (name === "simplify") result = old.accept(new Simplify());
    else if (name === "replace") result = old.accept(new Replace(a, saved.get(b)));
    else if (name === "raise") result = old.accept(new Raise(Number(a)));
    else result = old.accept(new Replace(a, new Num(Number(b)))).accept(new Simplify());
    out.push(`${result} ${result === old ? "same" : "new"}`);
  }
}

console.log(out.join("\n"));
