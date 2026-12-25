## Problem

**For each position k, find the k-th number whose neighbouring digits differ by at least d.**

```text
Input   Output
3 1     38
24
```

Nine one-digit tickets come first. After them, the blocks that start with 1, 2 and 3 hold 6, 5 and 5 tickets. Position 24 falls in the block of 3, as its fourth ticket, 38.

## Understand The Problem

- A rule looks only at two neighbouring digits, so the future depends only on the last digit.
- Leading zeros are not allowed, so the first digit is 1 to 9.
- The answer is a string because it can be very long.

> **Note:** With d = 8 the tickets are rare. The answer for a large k then has about 90 digits, far more than a 64-bit number holds.

## Coming Up With The Solution

### Example 1: gap 3, position 24

Take d = 5 and k = 11. Positions 1 to 9 are the single digits, so we need two-digit ticket number 2. First digit 1 allows 16, 17, 18, 19, which is 4 tickets. Since 2 is not more than 4, the first digit is 1. The second ticket in this block is 17.

**Why this example?** It shows both steps: finding the length, then choosing a block.

### Brute force

Make the tickets one after another until you reach k. With k near 10^18 this never ends.

### Optimal

Let `ways[r][c]` be the number of ways to add r digits after digit c. It is the sum of `ways[r-1][e]` over digits e with a gap of at least d. Stop the counts at 10^18, since we never need more. For a query, subtract the number of tickets of each length until k fits. Then, for each place, try digits from small to large: if a block has fewer than k tickets, subtract it, otherwise fix that digit.

## Writing The Solution

Read the input, call `kthTickets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-kth-number-far-neighbo-run]]

The time complexity is O(L · 100 + q · L · 10), L is the length of the answer (below 130) and the extra space is O(L · 10).

Common mistake: assuming the answer has at most 19 digits. A strict gap makes the tickets thin, so the answer grows long.

**To find the k-th object, count the blocks and skip whole blocks.**
