## Problem

**For every K, count the raga programmes in which exactly K neighbouring pairs have the same raga.**

```text
Input   Output
3       6 6 0 0
2 1 1
```

With sizes 2, 1, 1 there are 4!/2 = 12 programmes. The two equal songs touch in 6 of them, so both counts are 6.

## Understand The Problem

- Songs of one raga look the same in the programme.
- The output has `n` counts, for K from 0 to n−1.
- A run of x equal ragas holds x−1 repeats.

> **Note:** Forcing neighbours to differ is hard; allowing everything and correcting later is easy.

## Coming Up With The Solution

### Example 1: two ragas, two songs each

Take sizes 2 and 2. Choosing j repeats to glue leaves 4 − j blocks. With j = 0 there are 6 orders, with j = 1 there are 6, with j = 2 there are 2. A programme with K repeats appears C(K, j) times at level j. So exactly 2 repeats: 2 (AABB, BBAA). Exactly 1: 6 − 2·2 = 2. Exactly 0: 6 − 2 − 2 = 2.

**Why this example?** It shows the overcounting and how to peel it off from the top.

### Brute force

Build all programmes song by song. It works only for tiny n.

### Optimal

Cut the c songs of one raga into b blocks in C(c−1, b−1) ways. With b_i blocks per raga and B blocks in all, the free orders are B! / (b_1! · b_2! · ...). So multiply, over all ragas, the polynomial with C(c−1, b−1) / b! at x^b, then multiply the coefficient of x^B by B!. Split the ragas into two halves of about equal song count, so that each level of the recursion costs O(n log n). This count G[n−B] is the number of pairs (programme, set of n−B repeats in it), so G[j] = Σ C(K, j) · E[K]. Inverting, E[K] = Σ (−1)^(j−K) · C(j, K) · G[j]. Splitting C(j, K) into factorials makes it one correlation.

## Writing The Solution

Read the input, call `neighbourCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:concert-order-same-raga-neighb-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: reading G[j] as the answer. It counts a programme once for every choice of j of its repeats.

**Count "at least these pairs are glued", then invert with binomials; both steps are polynomial products.**
