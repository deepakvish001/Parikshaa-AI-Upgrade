## Problem

**For every check, find the smallest shade with different counts in the two stretches, or report that they are twins.**

```text
Input         Output
6 3           0 0
5 2 7 2 5 7   5 1
1 3 4 6       2 1
1 2 3 4
1 6 1 3
```

The first check holds the shades 2, 5 and 7 once on both sides. The second has shade 5 only on the left. The third has shade 2 twice against once.

## Understand The Problem

- A stretch is compared by counts, not by order.
- The difference is the first count minus the second, so it can be negative.
- `0 0` means every shade has equal counts.

> **Note:** The two stretches may have different lengths, and then they can never be twins.

## Coming Up With The Solution

### Example 1: same size, different shades

Take the shelf 3, 8, 5, 6. Compare 1..2 with 3..4: shades {3, 8} against {5, 6}. Both have two saris and both sum to 11. The smallest shade that differs is 3, once against zero, so the answer is `3 1`.

**Why this example?** Neither the number of saris nor the sum of the codes tells these two apart, so something stronger is needed.

### Brute force

Count both stretches for every check. That is 10^9 steps at the limits.

### Optimal

Give every shade a large random weight. Equal multisets give equal sums of weights, and different ones almost never do. Keep a tree over the sorted shades for every prefix of the shelf; a new version shares all but one path with the old one. The tree of a stretch is version `r` minus version `l - 1`. If the two root sums are equal, the stretches are twins. Otherwise walk down: if the left halves differ, the answer is there, else it is on the right. At the leaf, subtract the counts.

## Writing The Solution

Read the input, call `firstMismatch`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-sari-shelves-first-unequal-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: choosing the half by the number of saris. Halves with equal size can hold different shades.

**Random weights turn "same contents" into one number, and prefix versions give that number for any stretch.**
