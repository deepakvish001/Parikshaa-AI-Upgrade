## Problem

**For each question, find the largest sum of a block of open shelves inside l..r in year Y.**

```text
Input                           Output
6 7                             10
5 -2 4 -9 7 3                   7
1990 2000 1995 2010 1985 2020   5
1 6 2020                        7
1 6 2010                        -9
1 3 1995                        NONE
1 3 2000                        7
4 4 2010
4 4 2000
2 6 1990
```

In 2010 only shelf 6 is sealed, so the block 3 cannot reach it and the best is 7.

## Understand The Problem

- A block is contiguous and every shelf in it is open.
- It cannot be empty.
- Questions have different years and do not follow each other.

> **Note:** Skipping a sealed shelf is not allowed, so it is a wall and not a zero.

## Coming Up With The Solution

### Example 1: a wall in the middle

Take gains 4, 6, -20, 8 with opening years 1, 3, 1, 1. In year 2 shelf 2 is sealed, so the choices are 4, -20, 8 and -20 + 8, and 8 wins. In year 3 the block 4 + 6 gives 10.

**Why this example?** One shelf opening changes which blocks exist.

### Brute force

Scan the range for every question. That is up to 450 million shelf visits.

### Optimal

A segment tree node stores the total, the best block at its left end, the best at its right end and the best anywhere. Two neighbours join in constant time: the best of the two, or the left one's suffix plus the right one's prefix. A sealed shelf has all four values minus infinity, so no block can use it. Sort the shelves by opening year and open them one by one with path copying. The version for year Y is found by binary search. Join the nodes of l..r from left to right. If the best is still minus infinity, print NONE.

## Writing The Solution

Read the input, call `bestBlock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sealed-shelves-best-gain-block-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: giving a sealed shelf the value 0.

**Any summary that joins two neighbours can live in a persistent tree.**
