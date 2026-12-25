const s = require("fs").readFileSync(0, "utf8").trim();

// Return [winner, number of plates left].
function plateGame(s) {
  const stack = [];
  let moves = 0;
  for (const letter of s) {
    if (stack.length > 0 && stack[stack.length - 1] === letter) {
      stack.pop();
      moves++;
    } else {
      stack.push(letter);
    }
  }
  return [moves % 2 ? "Tara" : "Kabir", stack.length];
}

console.log(plateGame(s).join(" "));
