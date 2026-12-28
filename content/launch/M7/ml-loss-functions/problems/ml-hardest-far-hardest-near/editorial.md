## Problem

**For each picture find its farthest friend and nearest stranger, take the mean cost, and send the slope back to all three.**

```text
Input      Output
1          2.50000000 2
3 2 1.00   -0.10000000 -0.80000000
7 7 9      0.60000000 0.30000000
0 0        -0.50000000 0.50000000
3 4
3 0
```

Pictures 0 and 1 pay 3 and 2. Picture 2 has no friend, but as the stranger of both it still gets a slope.

## Understand The Problem

- Being skipped is about the anchor's role only.
- An anchor that costs 0 stays in the divisor.
- The slopes of one batch add up to 0, a quick check.

> **Note:** Taking the hardest pictures matters because most triplets already cost 0 and teach nothing.

## Coming Up With The Solution

### Example 1: friend and stranger on a line

Anchor at 0, friend at 3, stranger at -2, margin 1. The cost is 3 - 2 + 1 = 2. The friend's slope is +1, so a step moves it left, nearer. The stranger's slope is +1 too: from -2 it goes further left, away. The anchor gets -1 - 1 = -2.

**Why this example?** Three signs are easy to mix up, and on a line each can be checked by eye.

### Brute force

For every anchor scan all other pictures. With 2200 pictures of 16 numbers that is 77 million steps in plain Python for one batch.

### Optimal

Squared distances come from one product: $\|x\|^2 + \|y\|^2 - 2 x \cdot y$. Mask the table for friends and take the largest of each row, then mask the same runner and take the smallest. Whole numbers keep this exact, so ties go to the first index. Each paying anchor sends the unit vector of $a - f$ and that of $a - s$, with opposite signs. Scatter them with `np.add.at`, because one stranger may serve many anchors.

## Writing The Solution

Read the input, call `hardest_triplets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 · dim) and the extra space is O(n^2).

Common mistake: Leaving the diagonal in the friends' mask. A runner with one picture then has itself as a friend at distance 0 and is not skipped.

**Mask first, choose second, and add every share.**
