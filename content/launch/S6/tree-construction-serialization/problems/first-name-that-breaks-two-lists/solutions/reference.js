const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the 1-based index of the first clashing entry, or 0.
function firstClash(first, second) {
  const n = first.length;
  const where = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) where[second[i]] = i;
  const used = new Uint8Array(n + 1);
  const stack = [];
  let wall = -1;
  let open = 0;
  for (let k = 0; k < n; k++) {
    const p = where[first[k]];
    while (stack.length && stack[stack.length - 1] < p) wall = stack.pop();
    used[p] = 1;
    while (used[open]) open++;
    if (open < wall) return k + 1;
    stack.push(p);
  }
  return 0;
}

const n = data[0];
console.log(firstClash(data.slice(1, n + 1), data.slice(n + 1)));
