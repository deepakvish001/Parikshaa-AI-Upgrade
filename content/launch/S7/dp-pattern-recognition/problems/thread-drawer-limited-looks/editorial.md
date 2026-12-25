## Problem

**Plan which spool to lift first and next, so that the month's looks are fewest and no number needs more than h.**

```text
Input    Output
3 2      23
10 1 1
```

With two looks, spool 2 must come first, although spool 1 is asked most. The total is 23.

## Understand The Problem

- A plan is a tree: the first lift on top, one branch for each side.
- A number's looks equal its depth in that tree.
- `-1` means `n` is more than `2^h − 1`.

> **Note:** The row is sorted, so each side of a lift is again a stretch.

## Coming Up With The Solution

### Example 1: a free plan against a limited one

Take requests 20, 2, 1. With three looks, lift 1, then 2, then 3: 20 + 4 + 3 = 27. With two looks, lift 2 first: 2 + 40 + 2 = 44.

**Why this example?** The same requests give very different totals, so the limit matters.

### Brute force

Try each first lift and solve both sides again from scratch. The number of plans grows far too fast for 100 spools.

### Optimal

Let `best[d][l][r]` be the fewest looks for the stretch `l..r` when at most `d` looks are left. One spool `m` is lifted first. Every request in the stretch pays that look, and both sides are solved with `d − 1`. So the value is the request sum plus the cheapest `m`. A stretch with `d = 0` is allowed only when empty.

## Writing The Solution

Read the input, call `fewestLooks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:thread-drawer-limited-looks-run]]

The time complexity is O(h · n^3) and the extra space is O(n^2).

Common mistake: always lifting the most asked spool first. It can make one side too long or too costly.

**A limit on depth becomes one more size of the table.**
