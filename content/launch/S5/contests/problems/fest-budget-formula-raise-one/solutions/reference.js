const data = require("fs").readFileSync(0, "utf8").trim();

// Return [largest increase as a BigInt, position of that number counted from 1].
function bestRaise(s) {
  const kind = [], val = [], left = [], right = [], nodes = [], ops = [];
  const node = (k, v, a, b) => {
    kind.push(k);
    val.push(v);
    left.push(a);
    right.push(b);
    nodes.push(kind.length - 1);
  };
  const apply = () => {
    const k = ops.pop() === "+" ? 1 : 2;
    const b = nodes.pop();
    const a = nodes.pop();
    node(k, k === 1 ? val[a] + val[b] : val[a] * val[b], a, b);
  };
  const tokens = s.match(/\d+|[+*()]/g);
  for (const c of tokens) {
    if (c >= "0" && c[0] <= "9") node(0, BigInt(c), 0, 0);
    else if (c === "(") ops.push(c);
    else if (c === ")") {
      while (ops[ops.length - 1] !== "(") apply();
      ops.pop();
    } else {
      while (ops.length > 0 && ops[ops.length - 1] !== "(" && (ops[ops.length - 1] === "*" || c === "+")) apply();
      ops.push(c);
    }
  }
  while (ops.length > 0) apply();
  const m = kind.length;
  const mult = new Array(m).fill(0n);
  mult[m - 1] = 1n;
  for (let v = m - 1; v >= 0; v--) {
    const a = left[v], b = right[v];
    if (kind[v] === 1) {
      mult[a] = mult[v];
      mult[b] = mult[v];
    } else if (kind[v] === 2) {
      mult[a] = mult[v] * val[b];
      mult[b] = mult[v] * val[a];
    }
  }
  let best = 0n, at = 0, seen = 0;
  for (let v = 0; v < m; v++) {
    if (kind[v] !== 0) continue;
    seen++;
    if (mult[v] > best) {
      best = mult[v];
      at = seen;
    }
  }
  return [best, at];
}

const [best, at] = bestRaise(data);
console.log(best + " " + at);
