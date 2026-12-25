## Problem

**Count the rows of n beads that have no k neighbours with strictly climbing levels.**

```text
Input   Output
3 3 3   62
2 1 1
```

Of the 64 rows of 3 beads, only the 2 rows with levels 1, 2, 3 break, so 62 are left.

## Understand The Problem

- `c_i` is the number of shades of level i, and shades never change the climbing rule.
- `k` may be larger than `n` or `m`; then no strand breaks.
- `c_i` may be larger than the prime.

> **Note:** Beads of equal level stop a climb.

## Coming Up With The Solution

### Example 1: two levels with one shade each, k = 2, n = 3

The climbing numbers are 1, 2, 1. The signed series is 1 - 2x + x², and its inverse is 1 + 2x + 3x² + 4x³. The answer is 4: the levels 111, 211, 221 and 222.

**Why this example?** With k = 2 the good strands never climb, so you can list them.

### Brute force

Go bead by bead and remember the last level and the length of the climb. That is far too many states.

### Optimal

Let S be the series of good strands. Put a climbing block of length j in front of a good strand. We want signs that cancel everything but the empty strand. Take + for j = 0, k, 2k, ... and - for j = 1, k + 1, ... Look at the first climb of the joined strand: moving the cut to the next used length pairs a plus with a minus. So S times the signed series is 1. The numbers of climbing blocks are the coefficients of the product of (1 + c_i x), found by divide and conquer, and then one inverse gives S.

## Writing The Solution

Read the input, call `countStrands`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bead-strand-no-hard-climb-run]]

The time complexity is O(m log² m + n log n) and the extra space is O(n + m).

Common mistake: using only the term for length k. Longer climbs hold several short climbs that overlap.

**When bad patterns overlap, find the signed blocks and divide 1 by their series.**
