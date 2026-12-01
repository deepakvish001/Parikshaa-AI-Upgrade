const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const rows = Number(data[0]), cols = Number(data[1]);
const grid = [];
for (let r = 0; r < rows; r++) grid.push(data[2 + r].split(""));
const k = Number(data[2 + rows]);
const words = data.slice(3 + rows, 3 + rows + k);
const used = new Array(k).fill(false);

// Every maximal run of '-' of length at least 2, across and down, as [r, c, dr, dc, len],
// in the order the search fills them.
function findSlots() {
  const found = [];
  for (const [dr, dc] of [[0, 1], [1, 0]]) {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (grid[r][c] !== "-") continue;
        const pr = r - dr, pc = c - dc;
        if (pr >= 0 && pc >= 0 && grid[pr][pc] === "-") continue; // not the first cell of its run
        let len = 0;
        while (r + dr * len < rows && c + dc * len < cols && grid[r + dr * len][c + dc * len] === "-") len++;
        if (len >= 2) found.push([r, c, dr, dc, len]);
      }
    }
  }
  return orderSlots(found);
}

// Do slots a and b share a cell?
function crosses(a, b) {
  for (let i = 0; i < a[4]; i++)
    for (let j = 0; j < b[4]; j++)
      if (a[0] + a[2] * i === b[0] + b[2] * j && a[1] + a[3] * i === b[1] + b[3] * j) return true;
  return false;
}

// Most constrained first: the longest slot, then always the slot that crosses the most slots
// already chosen (ties: the longer one, then the first found). Each crossing fixes a letter.
function orderSlots(found) {
  const ordered = [], left = found.slice();
  while (left.length > 0) {
    let best = -1, bestCross = -1, bestLen = -1;
    for (let idx = 0; idx < left.length; idx++) {
      let cross = 0;
      for (const t of ordered) if (crosses(left[idx], t)) cross++;
      if (cross > bestCross || (cross === bestCross && left[idx][4] > bestLen)) {
        best = idx;
        bestCross = cross;
        bestLen = left[idx][4];
      }
    }
    ordered.push(left.splice(best, 1)[0]);
  }
  return ordered;
}

const slots = findSlots();

// Every cell of the slot is still empty or already holds the same letter.
function fits(word, r, c, dr, dc) {
  for (let j = 0; j < word.length; j++) {
    const ch = grid[r + dr * j][c + dc * j];
    if (ch !== "-" && ch !== word[j]) return false;
  }
  return true;
}

// Slots 0..i-1 are filled. Fill slots i, i+1, ... and return true when the whole grid is filled.
function fillSlot(i) {
  if (i === slots.length) return true;
  const [r, c, dr, dc, len] = slots[i];
  for (let w = 0; w < k; w++) {
    const word = words[w];
    if (used[w] || word.length !== len) continue;
    if (!fits(word, r, c, dr, dc)) continue;
    const wrote = [];
    for (let j = 0; j < len; j++) {
      const rr = r + dr * j, cc = c + dc * j;
      if (grid[rr][cc] === "-") {
        grid[rr][cc] = word[j];
        wrote.push([rr, cc]);
      }
    }
    used[w] = true;
    if (fillSlot(i + 1)) return true;
    used[w] = false;
    for (const [rr, cc] of wrote) grid[rr][cc] = "-";
  }
  return false;
}

fillSlot(0);
process.stdout.write(grid.map((row) => row.join("")).join("\n") + "\n");
