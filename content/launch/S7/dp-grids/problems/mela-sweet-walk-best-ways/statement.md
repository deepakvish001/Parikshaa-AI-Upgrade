Find the largest sum a grid path can collect, and how many paths collect exactly that sum.

The grid has `n` rows of `m` stalls. Every stall gives a fixed number of free sweets, and some give none. You enter at the top-left stall and leave at the bottom-right stall, moving only **right** or **down**. You take the sweets of every stall on the path, including the first and the last.

Two paths are different if they visit a different set of stalls.

**Return two numbers: the largest total of sweets, and the number of different paths with that total.** The number of paths can be huge, so give it modulo `1000000007`.

Write the function `bestWalks(sweets)` (in Python and C: `best_walks`) that returns both numbers.
