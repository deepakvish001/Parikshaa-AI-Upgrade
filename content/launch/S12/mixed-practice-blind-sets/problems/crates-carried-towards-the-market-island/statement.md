`n` islands are joined by `n - 1` bridges so that every island can reach every other. Island `i` has `a_i` crates of fish. One island is chosen as the **market**.

Two fishers, Meena and Joseph, take turns, and Meena starts. A move is: choose one island other than the market that has crates, and carry **one or more** of its crates across **one bridge**, to the next island on the way to the market. Crates at the market never move again. The player who cannot move loses. Both play as well as possible.

A move is a **winning first move** if Meena still wins after making it. Two moves differ if they use a different island or a different number of crates.

**For every island taken as the market, find the number of winning first moves.**

Write the function `winningMoves(n, parent, crates)` (in Python and C: `winning_moves`) that returns these `n` numbers.
