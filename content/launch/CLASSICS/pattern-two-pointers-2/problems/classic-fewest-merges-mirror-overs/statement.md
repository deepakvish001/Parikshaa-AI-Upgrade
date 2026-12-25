A cricket board has a row of `n` blocks, and each block shows the runs of one spell. The mess wall poster must look neat: the row must read the same from the left and from the right.

In one **merge** you take two **neighbouring** blocks and put one block with their **sum** in their place. The row gets one block shorter.

**Find the fewest merges that make the row read the same from both ends.** A row with one block already does.

Write the function `fewestMerges(runs)` (in Python and C: `fewest_merges`) that returns this number.
