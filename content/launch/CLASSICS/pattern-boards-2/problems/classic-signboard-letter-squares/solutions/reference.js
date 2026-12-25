const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function place(sorted, size, rows, found) {
  const k = rows.length;
  if (k === size) {
    found.push(rows.slice());
    return;
  }
  let begin = "";
  for (const row of rows) begin += row[k];
  let low = 0;
  let high = sorted.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (sorted[mid] < begin) low = mid + 1;
    else high = mid;
  }
  for (let i = low; i < sorted.length && sorted[i].startsWith(begin); i++) {
    rows.push(sorted[i]);
    place(sorted, size, rows, found);
    rows.pop();
  }
}

// Return every letter square as a list of rows, in dictionary order.
function wordSquares(words) {
  const sorted = words.slice().sort();
  const found = [];
  place(sorted, sorted[0].length, [], found);
  return found;
}

const squares = wordSquares(data.slice(2));
console.log([String(squares.length), ...squares.map((rows) => rows.join(" "))].join("\n"));
