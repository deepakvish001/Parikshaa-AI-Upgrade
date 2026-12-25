const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// stones is a list of [weight, strength, stock]. Return the largest strength, or -1.
function bestCounterweight(target, stones) {
  stones = [...stones].sort((s, t) => t[1] * s[0] - s[1] * t[0]);
  const n = stones.length;
  const widest = Math.max(...stones.map((s) => s[0]));
  const taken = new Array(n).fill(0);
  let rest = target;
  let total = 0;
  let edge = n; // the first kind that is not used up
  for (let i = 0; i < n && edge === n; i++) {
    const [weight, strength, stock] = stones[i];
    taken[i] = Math.min(stock, Math.floor(rest / weight));
    rest -= taken[i] * weight;
    total += taken[i] * strength;
    if (taken[i] < stock) edge = i;
  }
  if (edge === n) return rest === 0 ? total : -1;
  const reach = 2 * widest - 1;
  const low = widest * widest;
  const size = low + rest + 1;
  let best = new Float64Array(size).fill(-Infinity);
  best[low] = 0;
  const key = new Float64Array(size);
  const wait = new Int32Array(size);
  const moved = (w, gain, most, down) => {
    const after = new Float64Array(size).fill(-Infinity);
    for (let begin = 0; begin < Math.min(w, size); begin++) {
      let head = 0;
      let tail = 0;
      let x = down ? size - 1 - begin : begin;
      for (let turn = 0; x >= 0 && x < size; turn++, x += down ? -w : w) {
        if (best[x] !== -Infinity) {
          key[turn] = best[x] - turn * gain;
          while (tail > head && key[wait[tail - 1]] <= key[turn]) tail--;
          wait[tail++] = turn;
        }
        if (head < tail && wait[head] < turn - most) head++;
        if (head < tail) after[x] = key[wait[head]] + turn * gain;
      }
    }
    return after;
  };
  for (let i = 0; i < n; i++) {
    const [weight, strength, stock] = stones[i];
    const out = Math.min(taken[i], reach);
    const left = Math.min(stock - taken[i], reach);
    if (out > 0) best = moved(weight, -strength, out, true);
    if (i >= edge && left > 0) best = moved(weight, strength, left, false);
  }
  return best[low + rest] === -Infinity ? -1 : total + best[low + rest];
}

const [n, target] = data;
const stones = [];
for (let i = 0; i < n; i++) stones.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(String(bestCounterweight(target, stones)));
