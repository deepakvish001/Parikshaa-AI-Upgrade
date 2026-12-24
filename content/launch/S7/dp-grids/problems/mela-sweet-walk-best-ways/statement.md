A mela ground has `n` rows of `m` stalls. Every stall gives each visitor a fixed number of free sweets, and some give none. Meena enters at the top-left stall and leaves at the bottom-right stall, moving only **right** or **down**. She takes the sweets of every stall on her walk, including the first and the last.

**Find the largest number of sweets she can collect, and the number of different walks that collect exactly that many.** Two walks are different if they visit a different set of stalls. The number of walks can be huge, so give it modulo `1000000007`.

Write the function `bestWalks(sweets)` (in Python and C: `best_walks`) that returns both numbers.
