Find the longest block of neighbouring sacks that becomes nearly equal after leaving out at most one sack.

- There are `n` sacks in a row. Sack `i` weighs `w[i]` kg.
- A block is **even** if you can leave out **at most one** of its sacks so that, among the rest, heaviest minus lightest is at most `d`.

**Find the length of the longest even block, and its starting position.** The length counts all sacks, including the left one. If several have this length, take the one that starts first.

Write the function `longestEven(n, d, w)` (in Python and C: `longest_even`) that returns the length and the start.
