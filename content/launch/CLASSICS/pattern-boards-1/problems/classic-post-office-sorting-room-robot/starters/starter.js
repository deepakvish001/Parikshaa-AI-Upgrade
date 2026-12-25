const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const rows = Number(data[0]);
const cols = Number(data[1]);
let rowAt = Number(data[2]) - 1;
let colAt = Number(data[3]) - 1;
let heading = Number(data[4]);
const grid = data.slice(5);
const home = [rowAt, colAt, heading];
const callLimit = 20 * rows * cols + 20;
let calls = 0;
const cleanedCells = new Set();
const DR = [-1, 0, 1, 0];
const DC = [0, 1, 0, -1];

function usedCall() {
  if (++calls > callLimit) {
    console.log("Too many questions");
    process.exit(0);
  }
}

function robotMove() {
  usedCall();
  const a = rowAt + DR[heading];
  const b = colAt + DC[heading];
  if (a < 0 || a >= rows || b < 0 || b >= cols || grid[a][b] !== ".") return false;
  rowAt = a;
  colAt = b;
  return true;
}

function robotTurnLeft() {
  usedCall();
  heading = (heading + 3) % 4;
}

function robotTurnRight() {
  usedCall();
  heading = (heading + 1) % 4;
}

function robotClean() {
  usedCall();
  cleanedCells.add(rowAt * 100 + colAt);
}

// Use only robotMove, robotTurnLeft, robotTurnRight and robotClean.
function cleanRoom() {
  // TODO: your code here
}

// call your function, then print the result
