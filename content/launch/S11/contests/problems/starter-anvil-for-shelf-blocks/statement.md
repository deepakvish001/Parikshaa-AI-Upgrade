Sukhi the blacksmith keeps `n` iron blocks on shelves `1` to `n`. Block `i` weighs `w[i]` kg.

He grows an anvil from blocks. A block can be shaped only on an anvil that weighs **at least as much as the block**. After shaping it he welds it on, so the anvil gets heavier by the weight of that block.

For each of `q` plans he uses exactly the blocks on shelves `l` to `r`, in **any order he likes**. Every plan starts afresh with a new starter anvil.

**For each plan, find the smallest starter anvil weight (a whole number of kg) with which all those blocks can be welded on.**

Write the function `lightestAnvils(w, plans)` (in Python and C: `lightest_anvils`) that returns the answers in the order of the plans.
