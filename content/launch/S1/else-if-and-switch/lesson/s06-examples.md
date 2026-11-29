**Example 1: a grade ladder** (in the ladder section). 90 and above A, 75 to 89 B, 50 to 74 C, below 50 D. For 82: `B`. Test it yourself with 90, 89, 75, 74, 50 and 49: the six edge values.

**Example 2: positive, negative or zero** (same section). The input 0 falls through both conditions to the `else`: `Zero`.

**Example 3: a day name with switch** (in the switch section). Day 7 jumps to `case 7` and prints `Weekend`. Try 4: no case matches, so `default` prints `Other day`. Then delete one `break` and run day 1 to see fall-through for yourself.

**Example 4: the ternary** (in the ternary section). For `14 9`: the bigger is 14, and 14 is even, so `14 even`.

**Example 5: a slab bill** (in the dry run below). An "at most" ladder that starts from the lowest slab.
