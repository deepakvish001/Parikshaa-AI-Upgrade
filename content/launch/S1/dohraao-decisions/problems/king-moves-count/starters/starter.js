const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the board size n and the king's row r and column c are already read
const r = Number(data[1]);
const c = Number(data[2]);

// yahan likho: print how many squares of the n x n board the king can move to in one move
