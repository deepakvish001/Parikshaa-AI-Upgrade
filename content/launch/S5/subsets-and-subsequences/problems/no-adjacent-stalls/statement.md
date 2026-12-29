There are `n` stalls in a row, numbered 0 to `n - 1`; stall `i` expects `a[i]` visitors. Choose a set of stalls with **no two neighbouring** (`i` and `i + 1`) and a total of **at least `S`**.

**Count such sets.** The empty set has total 0 and counts only when `S = 0`.

Write a recursive function `countWays(i, need)` (in Python and C: `count_ways`): stalls `0..i-1` are decided and `need` is what is still missing. At stall `i`, skip it and go to `i + 1`, or pick it and jump to `i + 2`.

**Prune:** if `need` is more than the footfall of **all** stalls from `i` on, return 0 at once. A table of suffix sums gives that in one step.
