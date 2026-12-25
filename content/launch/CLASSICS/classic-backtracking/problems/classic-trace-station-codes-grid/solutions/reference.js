const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the codes of words that can be traced in grid, in list order.
function tracedCodes(grid, words) {
  const rows = grid.length;
  const cols = grid[0].length;
  const root = new Map();
  words.forEach((word, index) => {
    let node = root;
    for (const ch of word) {
      if (!node.has(ch)) node.set(ch, new Map());
      node = node.get(ch);
    }
    node.set("$", index);
  });
  const board = grid.map((row) => row.split(""));
  const hit = new Array(words.length).fill(false);
  const walk = (i, j, parent) => {
    const ch = board[i][j];
    const node = parent.get(ch);
    if (node === undefined) return;
    if (node.has("$")) {
      hit[node.get("$")] = true;
      node.delete("$");
    }
    board[i][j] = "#";
    if (i > 0) walk(i - 1, j, node);
    if (i + 1 < rows) walk(i + 1, j, node);
    if (j > 0) walk(i, j - 1, node);
    if (j + 1 < cols) walk(i, j + 1, node);
    board[i][j] = ch;
    if (node.size === 0) parent.delete(ch);
  };
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < cols; j++) walk(i, j, root);
  return words.filter((_, k) => hit[k]);
}

const rows = Number(data[0]);
const grid = data.slice(2, 2 + rows);
const words = data.slice(3 + rows);
const answer = tracedCodes(grid, words);
console.log([answer.length, ...answer].join("\n"));
