const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Prop i costs full[i], or card[i] if one of the k discount cards is used on it
// (at most one card per prop, each card once). Return the largest number of
// different props that can be bought with at most `budget` rupees.
// JavaScript has no priority queue: write a small min-heap.
function mostProps(full, card, k, budget) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
