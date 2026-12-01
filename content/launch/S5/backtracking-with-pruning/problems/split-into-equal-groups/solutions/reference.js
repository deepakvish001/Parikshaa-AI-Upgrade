const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Puts the boxes order[p..] into the k groups; true when every box has a group.
function place(p, order, w, k, target, sums, group) {
  // Base case: every box has a group, and no group passed the target, so every group is exactly the target.
  if (p === order.length) return true;
  const box = order[p];
  const x = w[box];
  let emptyTried = false;
  for (let j = 0; j < k; j++) {
    // Rule check before we choose: the group must have room for this box.
    if (sums[j] + x > target) continue;
    // Symmetry: all empty groups look the same, so we try only the first empty one.
    if (sums[j] === 0) {
      if (emptyTried) continue;
      emptyTried = true;
    }
    sums[j] += x; // choose
    group[box] = j + 1;
    if (place(p + 1, order, w, k, target, sums, group)) return true; // explore
    sums[j] -= x; // undo
  }
  return false;
}

// Returns the group of every box (1..k), or null when no split exists.
function splitGroups(w, k) {
  const n = w.length;
  const total = w.reduce((a, b) => a + b, 0);
  // Prune 1: k equal groups need a total that k divides.
  if (total % k !== 0) return null;
  const target = total / k;
  // Prune 2: a box heavier than one group can never fit.
  if (Math.max(...w) > target) return null;
  // Heaviest first (equal weights keep their input order): Array.prototype.sort is stable.
  const order = [...Array(n).keys()].sort((a, b) => w[b] - w[a]);
  const sums = new Array(k).fill(0);
  const group = new Array(n).fill(0);
  return place(0, order, w, k, target, sums, group) ? group : null;
}

const n = data[0];
const k = data[1];
const w = data.slice(2, 2 + n);
const group = splitGroups(w, k);
if (group === null) process.stdout.write("NO\n");
else process.stdout.write("YES\n" + group.join(" ") + "\n");
