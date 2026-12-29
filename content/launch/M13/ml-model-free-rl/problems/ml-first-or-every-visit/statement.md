Estimate the value of each stall from recorded walks, in two ways: first-visit and every-visit Monte Carlo.

**Write `visit_values(walks, S, gamma)`.** `walks` is a list of pairs `(stalls, coins)`, two arrays of the same length: the stall at each stop and the coins won **at that stop** (a loss is negative). Stalls are 0 to `S - 1`. A child may revisit a stall or stay two stops in a row; each stop counts on its own.

The **return** of stop $i$ is the winnings from there to the end of the walk:

$$G_i = r_i + \gamma \, r_{i+1} + \gamma^2 \, r_{i+2} + \dots$$

A stall's value is a plain average of returns:

- **First visit:** from each walk, only the return of the first stop at that stall.
- **Every visit:** returns of all stops at that stall, from all walks, in one average.

**Return two arrays of length `S`**: the first-visit values and the every-visit values. A stall nobody visited has 0 in both. A walk that never reached a stall says nothing about it.
