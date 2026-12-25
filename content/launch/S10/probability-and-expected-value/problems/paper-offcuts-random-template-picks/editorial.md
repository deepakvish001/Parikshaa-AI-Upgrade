## Problem

**Find the expected number of offcuts that the printer picks before the shelf is empty.**

```text
Input   Output
4       748683267
3 3
1 2
2 1
1 1
```

In sample 1 the chances are 1, 1/2, 1/2 and 1/4, because 1, 2, 2 and 4 offcuts cover each one.

## Understand The Problem

- A pick removes itself and everything not larger in both sides.
- Equal sizes cover each other.
- The order of picks is random, so we want an average.

> **Note:** We never need to follow the shelf. Each offcut can be judged alone.

## Coming Up With The Solution

### Example 1: a small offcut under two large ones

Take 9×9, 8×8 and 2×2. The offcut 8×8 is covered by 9×9 and itself, so it is picked half of the time. The offcut 2×2 is covered by all three, so 1/3. The offcut 9×9 is always picked. The total is 11/6.

**Why this example?** It shows that only the offcuts covering an item matter, not how they were removed.

### Brute force

Try all sets of remaining offcuts. With 60000 offcuts there are far too many.

### Optimal

Think of a random order of all offcuts and pick the next one still on the shelf. Offcut i is picked exactly when it stands first among the c offcuts that cover it, itself included. That has chance 1/c. By linearity the answer is the sum of 1/c. To count c, go through widths from large to small. Add all offcuts of one width to a Fenwick tree over heights, then ask how many are at least as tall.

## Writing The Solution

Read the input, call `expectedPicks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:paper-offcuts-random-template-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: asking the tree right after each insert. Offcuts of the same width that come later are missed.

**For a random elimination, ask when an item comes first among its removers.**
