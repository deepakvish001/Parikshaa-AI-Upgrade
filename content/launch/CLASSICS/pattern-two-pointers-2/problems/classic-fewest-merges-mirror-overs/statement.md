Make a row of numbers read the same from both ends by merging neighbours. There are `n` blocks, and each shows the runs of one spell.

In one **merge** you take two **neighbouring** blocks and put one block with their **sum** in their place. The row gets one block shorter.

**Find the fewest merges that make the row read the same from both ends.** A row with one block already does.

Write the function `fewestMerges(runs)` (in Python and C: `fewest_merges`) that returns this number.
