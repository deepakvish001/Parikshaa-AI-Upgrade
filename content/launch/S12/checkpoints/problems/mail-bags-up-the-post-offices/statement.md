**Count Asha's winning first moves in a two-player game of moving mail bags up a tree of `n` post offices.**

- Office `1` is the head office. Every other office `i` has one office `p[i]` above it, with `p[i] < i`.
- Office `i` holds `a[i]` mail bags.
- Asha and Babu take turns. Asha starts.
- In one turn a player picks **one office other than the head office** and moves **at least 1 and at most `k`** of its bags to the office just above it.
- Bags that reach office `1` are never moved again. The player who cannot move loses.
- Both play as well as possible. A **winning first move** is a move of Asha after which Babu loses.
- Two moves are different if the office or the number of bags differs.

Write the function `winningMoves(k, p, a)` (in Python and C: `winning_moves`) that returns this count.
