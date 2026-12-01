const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let cols = [];       // cols[c]: the addend letters in column c, counted from the right
let resultCol = [];  // resultCol[c]: the result letter in column c
let val = {};        // digit of each letter, -1 while unknown
let used = [];
let lead = new Set();
let letters = [];    // the letters of the puzzle in alphabetical order
let cnt = 0;
let best = null;

function solveColumn(col, k, colSum, carry) {
  // Base case: every column is done. The sum is right only if no carry is left over.
  if (col === resultCol.length) {
    if (carry === 0) {
      cnt++;
      const digits = letters.map((ch) => val[ch]).join("");
      if (best === null || digits < best) best = digits;
    }
    return;
  }
  const cells = cols[col];
  const r = resultCol[col];
  if (k < cells.length) {
    const ch = cells[k];
    if (val[ch] >= 0) {
      solveColumn(col, k + 1, colSum + val[ch], carry);
      return;
    }
    // Forced digit: ch is the last unknown letter of this column and the result digit is known.
    let forced = val[r] >= 0;
    let laterSum = 0;
    for (let q = k + 1; q < cells.length && forced; q++) {
      if (cells[q] === ch || val[cells[q]] < 0) forced = false;
      else laterSum += val[cells[q]];
    }
    let from = 0;
    let to = 9;
    if (forced) from = to = (((val[r] - colSum - carry - laterSum) % 10) + 10) % 10;
    for (let d = from; d <= to; d++) {
      if (used[d] || (d === 0 && lead.has(ch))) continue;
      used[d] = true;
      val[ch] = d;
      solveColumn(col, k + 1, colSum + d, carry);
      used[d] = false;
      val[ch] = -1;
    }
    return;
  }
  // All letters of this column are known: the result letter must be (colSum + carry) % 10.
  const total = colSum + carry;
  const d = total % 10;
  if (val[r] >= 0) {
    if (val[r] === d) solveColumn(col + 1, 0, 0, Math.floor(total / 10));
    return;
  }
  if (used[d] || (d === 0 && lead.has(r))) return;
  used[d] = true;
  val[r] = d;
  solveColumn(col + 1, 0, 0, Math.floor(total / 10));
  used[d] = false;
  val[r] = -1;
}

// Returns the number of solutions; best gets the smallest digit string (letters in alphabetical order).
function solvePuzzle(puzzle) {
  const [left, result] = puzzle.split("=");
  const words = left.split("+");
  cnt = 0;
  best = null;
  const longest = Math.max(...words.map((w) => w.length));
  letters = [...new Set(puzzle.replace(/[+=]/g, ""))].sort();
  // The result is at least as long as the longest addend, and at most one digit longer.
  if (longest > result.length || result.length > longest + 1) return 0;
  val = {};
  for (const ch of letters) val[ch] = -1;
  lead = new Set([...words, result].filter((w) => w.length > 1).map((w) => w[0]));
  const L = result.length;
  cols = [];
  resultCol = [];
  for (let c = 0; c < L; c++) {
    cols.push(words.filter((w) => c < w.length).map((w) => w[w.length - 1 - c]));
    resultCol.push(result[L - 1 - c]);
  }
  used = new Array(10).fill(false);
  solveColumn(0, 0, 0, 0);
  return cnt;
}

const t = Number(data[0]);
const out = [];
for (let q = 1; q <= t; q++) {
  const puzzle = data[q];
  const c = solvePuzzle(puzzle);
  out.push(String(c));
  if (c > 0) {
    out.push([...puzzle].map((ch) => (ch === "+" || ch === "=" ? ch : best[letters.indexOf(ch)])).join(""));
  }
}
process.stdout.write(out.join("\n") + "\n");
