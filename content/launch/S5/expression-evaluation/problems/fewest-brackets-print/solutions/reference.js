const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Precedence: ^ binds tightest, then * /, then + -. A letter (a leaf) never needs brackets: level 4.
function precOf(c) {
  if (c === "+" || c === "-") return 1;
  if (c === "*" || c === "/") return 2;
  if (c === "^") return 3;
  return 4;
}

function fewestBrackets(s) {
  const n = s.length;
  const left = new Int32Array(n).fill(-1);
  const right = new Int32Array(n);
  const wrap = new Uint8Array(n);
  const stk = [];
  for (let i = 0; i < n; i++) {
    const c = s[i];
    if (precOf(c) < 4) {
      const b = stk.pop(); // right operand: pushed last
      const a = stk.pop();
      left[i] = a;
      right[i] = b;
      const p = precOf(c), pa = precOf(s[a]), pb = precOf(s[b]);
      wrap[a] = pa < p || (pa === p && c === "^") ? 1 : 0;
      wrap[b] = pb < p || (pb === p && c !== "^") ? 1 : 0;
    }
    stk.push(i);
  }
  // In-order walk: x >= 0 visit node x; -1 write ")"; -2 - k write the operator s[k].
  const out = [];
  const todo = [stk[0]];
  while (todo.length > 0) {
    const x = todo.pop();
    if (x === -1) out.push(")");
    else if (x < -1) out.push(s[-2 - x]);
    else {
      if (wrap[x]) { out.push("("); todo.push(-1); }
      if (left[x] === -1) out.push(s[x]);
      else {
        todo.push(right[x]);
        todo.push(-2 - x);
        todo.push(left[x]);
      }
    }
  }
  return out.join("");
}

function main() {
  const t = Number(lines[0]);
  const out = [];
  for (let q = 0; q < t; q++) out.push(fewestBrackets(lines[1 + q].trim()));
  process.stdout.write(out.join("\n") + "\n");
}

main();
