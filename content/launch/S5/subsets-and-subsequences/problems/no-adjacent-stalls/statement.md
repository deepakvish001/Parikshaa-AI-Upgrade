The village mela has `n` stalls in one row, numbered 0 to `n - 1`. Stall `i` expects a footfall of `a[i]` visitors.

The organisers want a diya-lighting show at some of the stalls. The fire officer has one rule: **two neighbouring stalls (`i` and `i + 1`) can never both have a show**. The sponsor has one rule too: the chosen stalls together must expect **at least `S` visitors**.

**Count the sets of stalls that follow both rules.**

The empty set (no show at all) has a footfall of 0. It counts only when `S = 0`. A set with one stall never breaks the fire rule.

Write a recursive function `countWays(i, need)` (in Python and C: `count_ways`): stalls `0..i-1` are already decided, and `need` is how much footfall is still missing. At stall `i`, either skip it and go to `i + 1`, or pick it and jump to `i + 2`, because stall `i + 1` can no longer have a show.

**Prune** the search: if `need` is bigger than the footfall of **all** the stalls from `i` on, no choice of them can reach `S`, so return 0 at once. A table of suffix sums gives that number in one step.
