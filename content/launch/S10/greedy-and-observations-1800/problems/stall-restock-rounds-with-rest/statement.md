A cart restocks vegetable stalls in rounds `1, 2, 3, ...`. Stall `i` needs `a[i]` crates.

In one round the cart drops **one crate each at up to `k` different stalls**. A stall that got a crate in one round needs that whole next round to unpack it, so **no stall gets crates in two rounds in a row**. A round may drop fewer than `k` crates, or none.

**Find the smallest number of rounds in which every stall gets all its crates.**

Write the function `fewestRounds(k, a)` (in Python and C: `fewest_rounds`).
