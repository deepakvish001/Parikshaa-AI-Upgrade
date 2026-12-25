const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(h, key, weight) {
  let i = h.length;
  h.push(null);
  while (i && h[(i - 1) >> 1][0] > key) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = [key, weight];
}

function pop(h) {
  const last = h.pop();
  if (!h.length) return;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let c = 2 * i + 1;
    if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++;
    if (h[c][0] >= last[0]) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = last;
}

// Return the smallest total cost as a BigInt.
function cheapestFix(n, lo, hi, up, down, a) {
  const left = [];
  const right = [];
  let shiftLeft = 0;
  let shiftRight = 0;
  let total = 0n;
  for (let i = 0; i < n; i++) {
    const target = a[i];
    if (i) {
      shiftLeft += lo;
      shiftRight += hi;
    }
    let need = down;
    while (need && right.length && right[0][0] + shiftRight < target) {
      const where = right[0][0] + shiftRight;
      const move = Math.min(need, right[0][1]);
      total += BigInt(move * (target - where));
      right[0][1] -= move;
      if (!right[0][1]) pop(right);
      push(left, -(where - shiftLeft), move);
      push(right, target - shiftRight, move);
      need -= move;
    }
    if (need) push(left, -(target - shiftLeft), need);
    need = up;
    while (need && left.length && -left[0][0] + shiftLeft > target) {
      const where = -left[0][0] + shiftLeft;
      const move = Math.min(need, left[0][1]);
      total += BigInt(move * (where - target));
      left[0][1] -= move;
      if (!left[0][1]) pop(left);
      push(right, where - shiftRight, move);
      push(left, -(target - shiftLeft), move);
      need -= move;
    }
    if (need) push(right, target - shiftRight, need);
  }
  return total;
}

const [n, lo, hi, up, down] = data;
console.log(cheapestFix(n, lo, hi, up, down, data.slice(5)).toString());
