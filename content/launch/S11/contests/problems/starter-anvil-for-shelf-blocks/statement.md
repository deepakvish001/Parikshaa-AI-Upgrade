`n` iron blocks sit on shelves `1` to `n`; block `i` weighs `w[i]` kg.

A block can be added to an anvil only if the anvil weighs **at least as much as the block**. After adding it, the anvil gets heavier by that block's weight.

Each of `q` plans uses exactly the blocks on shelves `l` to `r`, in **any order you like**, starting afresh with a new starter anvil.

**For each plan, find the smallest starter anvil weight (a whole number of kg) with which all those blocks can be welded on.**

Write the function `lightestAnvils(w, plans)` (in Python and C: `lightest_anvils`) that returns the answers in the order of the plans.
