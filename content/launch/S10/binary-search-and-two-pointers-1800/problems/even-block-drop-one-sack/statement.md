Porters in the mandi like sacks of nearly equal weight. `n` sacks stand in a row, and sack `i` weighs `w[i]` kg.

A block of **neighbouring** sacks is **even** if the porters can leave behind **at most one** sack of the block, so that in the remaining sacks the heaviest minus the lightest is at most `d`.

**Find the length of the longest even block, and the position where it starts.** The length counts all sacks of the block, including the one left behind. If several even blocks have this length, take the one that starts first.

Write the function `longestEven(n, d, w)` (in Python and C: `longest_even`) that returns the length and the start.
