const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Values reach 10^18, past 2^53, so they are BigInt.
function precOf(op) {
  return op === "*" ? 2 : 1;
}

function applyTop(nums, ops) {
  const op = ops.pop();
  const b = nums.pop();
  const a = nums.pop();
  nums.push(op === "+" ? a + b : op === "-" ? a - b : a * b);
}

function isDigit(c) {
  return c >= "0" && c <= "9";
}

function isAlnum(c) {
  return isDigit(c) || (c >= "a" && c <= "z");
}

function runLine(line, table) {
  const eq = line.indexOf("=");
  const name = line.slice(0, eq);
  const s = line.slice(eq + 1);
  const nums = [];
  const ops = [];
  let i = 0;
  const n = s.length;
  while (i < n) {
    const c = s[i];
    if (isAlnum(c)) {
      let j = i;
      while (j < n && isAlnum(s[j])) j++;
      const tok = s.slice(i, j);
      nums.push(isDigit(c) ? BigInt(tok) : table.get(tok));
      i = j;
      continue;
    }
    if (c === "(") ops.push(c);
    else if (c === ")") {
      while (ops[ops.length - 1] !== "(") applyTop(nums, ops);
      ops.pop();
    } else {
      while (ops.length > 0 && ops[ops.length - 1] !== "(" && precOf(ops[ops.length - 1]) >= precOf(c)) applyTop(nums, ops);
      ops.push(c);
    }
    i++;
  }
  while (ops.length > 0) applyTop(nums, ops);
  const value = nums[nums.length - 1];
  table.set(name, value);
  return value;
}

function main() {
  const m = Number(lines[0]);
  const table = new Map();
  const out = [];
  for (let q = 0; q < m; q++) out.push(runLine(lines[1 + q].trim(), table).toString());
  process.stdout.write(out.join("\n") + "\n");
}

main();
