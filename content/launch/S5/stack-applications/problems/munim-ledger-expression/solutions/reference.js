const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MOD = 1000000007n;
const M = 1000000007;

// Precedence: unary minus 'u' binds tightest, then '*', then binary '+' and '-'.
function prec(op) {
  if (op === "u") return 3;
  if (op === "*") return 2;
  return 1;
}

// Pop one operator and its operand(s), push the result back on nums.
function reduceTop(nums, ops) {
  const op = ops.pop();
  const right = nums.pop();
  let val;
  if (op === "u") {
    val = (M - right) % M;
  } else {
    const left = nums.pop();
    if (op === "+") val = (left + right) % M;
    else if (op === "-") val = (((left - right) % M) + M) % M;
    // The product can reach 10^18, beyond 2^53, so it is done in BigInt.
    else val = Number((BigInt(left) * BigInt(right)) % MOD);
  }
  nums.push(val);
}

function evaluate(s) {
  const nums = [];
  const ops = [];
  let expectOperand = true;
  let i = 0;
  const n = s.length;
  while (i < n) {
    const c = s[i];
    if (c >= "0" && c <= "9") {
      let v = 0;
      while (i < n && s[i] >= "0" && s[i] <= "9") v = v * 10 + (s.charCodeAt(i++) - 48);
      nums.push(v % M);
      expectOperand = false;
      continue;
    }
    if (c === "(") {
      ops.push(c);
    } else if (c === ")") {
      while (ops[ops.length - 1] !== "(") reduceTop(nums, ops);
      ops.pop();
      expectOperand = false;
    } else if (c === "-" && expectOperand) {
      ops.push("u"); // unary minus: a prefix operator, pop nothing
    } else {
      while (ops.length > 0 && ops[ops.length - 1] !== "(" && prec(ops[ops.length - 1]) >= prec(c)) reduceTop(nums, ops);
      ops.push(c);
      expectOperand = true;
    }
    i++;
  }
  while (ops.length > 0) reduceTop(nums, ops);
  return nums[nums.length - 1];
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) out.push(String(evaluate(data[1 + q])));
process.stdout.write(out.join("\n") + "\n");
