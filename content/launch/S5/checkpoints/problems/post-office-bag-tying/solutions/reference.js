const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the grades of the pile, bottom to top.
function tieBags(grades) {
  const pile = [];
  for (let grade of grades) {
    while (pile.length && pile[pile.length - 1] === grade) {
      pile.pop();
      grade++;
    }
    pile.push(grade);
  }
  return pile;
}

const pile = tieBags(data.slice(1));
console.log(pile.length);
console.log(pile.join(" "));
