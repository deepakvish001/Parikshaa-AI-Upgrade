Find the fewest rounds in which every stall gets all its crates.

Rounds are `1, 2, 3, ...`, and stall `i` needs `a[i]` crates.

In one round the cart drops **one crate each at up to `k` different stalls**. A stall that got a crate needs the whole next round to unpack it, so **no stall gets crates in two rounds in a row**. A round may drop fewer than `k` crates, or none.

**Return the smallest number of rounds.**

Write the function `fewestRounds(k, a)` (in Python and C: `fewest_rounds`).
