## Problem

**For each question, find the k-th year without a coin, ordered by distance from x and then by year.**

```text
Input     Output
9 4 7     2
3 4 4 6   2
3 4 2     4
1 5       7
3 4 1
2 4
2 4
3 4 1
3 9 3
```

The gaps at the start are 1, 2, 5, 7, 8 and 9. Year 4 is filled, year 3 is filled and year 5 is a gap at distance 1. Year 2 is the next one at distance 2, so the first answer is 2.

## Understand The Problem

- A year is a gap only when its number of coins is 0.
- The order is by distance from `x`; on equal distance the smaller year is first.
- The answer is `-1` when the whole wall has fewer than `k` gaps.

> **Note:** The questions come between the changes, so a list of gaps built once would be out of date at once.

## Coming Up With The Solution

### Example 1: a small wall with a tie

Take m = 7 with coins only at years 3 and 4, and ask x = 4, k = 3. The gaps are 1, 2, 5, 6, 7. Distance 1 holds year 5. Distance 2 holds years 2 and 6. So the order starts 5, 2, 6, and the answer is 6.

**Why this example?** Both sides have a gap at the same distance, so the tie rule decides which one is second.

### Brute force

For every question, step outwards from `x` one year at a time and count gaps. A question can cost m steps, so q = 40000 questions on m = 50000 years cost about a billion.

### Optimal

Store a flag for each year and, for each block of 224 years, the number of gaps in it. A block count changes only when a year turns from filled to empty or back. To count the gaps up to year i, add the whole blocks before it and then the flags inside its block. Now the number of gaps between `x - d` and `x + d` only grows with `d`, so binary search the smallest `d` that reaches `k`. Count the gaps strictly inside that distance. If `k` is one more than this and `x - d` is a gap, the answer is `x - d`, otherwise `x + d`. One question costs about √m · log m.

## Writing The Solution

Read the input, call `closestGaps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-closest-year-without-coin-run]]

The time complexity is O(q · √m · log m) and the extra space is O(m).

Common mistake: updating the block count for every coin, although only the first coin and the last coin of a year change the gaps.

**Cheap changes and square root counting fit well when changes are many.**
