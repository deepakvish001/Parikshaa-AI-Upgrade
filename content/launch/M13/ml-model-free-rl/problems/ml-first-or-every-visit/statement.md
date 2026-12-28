At a school fair each child walks from stall to stall. A walk is written down as two rows: the stall at each stop, and the coins won **at that stop** (a loss is negative). A child may come back to a stall, or stay for two stops in a row: each stop counts on its own.

The **return** of stop $i$ is what the child wins from there to the end of the walk. Coins won $k$ stops later count $\gamma^k$ times:

$$G_i = r_i + \gamma \, r_{i+1} + \gamma^2 \, r_{i+2} + \dots$$

The value of a stall is an average of returns. There are two ways to choose which returns go in:

- **First visit:** from each walk, only the return of the first stop at that stall.
- **Every visit:** the returns of all the stops at that stall, from all walks, in one plain average.

**Write `visit_values(walks, S, gamma)`.** `walks` is a list of pairs `(stalls, coins)`, two arrays of the same length. The stalls are numbered 0 to `S - 1`. Return two arrays of length `S`: the first-visit values and the every-visit values. A stall that nobody visited has the value 0 in both. A walk that never reached a stall says nothing about that stall.
