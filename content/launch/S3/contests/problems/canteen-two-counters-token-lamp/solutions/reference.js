const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [moves of the lamp, longest run of calls from one counter].
function lampReport(dosa, paratha) {
  const n = dosa.length;
  const m = paratha.length;
  let i = 0, j = 0, moves = 0, run = 0, longest = 0, last = 0;
  for (let call = 0; call < n + m; call++) {
    let counter;
    if (j === m || (i < n && dosa[i] < paratha[j])) {
      counter = 1;
      i++;
    } else {
      counter = 2;
      j++;
    }
    if (counter === last) {
      run++;
    } else {
      moves += last ? 1 : 0;
      run = 1;
    }
    longest = Math.max(longest, run);
    last = counter;
  }
  return [moves, longest];
}

const n = data[0];
console.log(lampReport(data.slice(2, 2 + n), data.slice(2 + n)).join(" "));
