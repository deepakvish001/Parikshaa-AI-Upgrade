## Problem

**Find the longest subsequence of at least three totals where each pick is the sum of the two before it.**

```text
Input             Output
7                 5
2 3 4 5 8 13 20
```

The chain 2, 3, 5, 8, 13 uses five totals. The total 20 is not 8 + 13, so the chain stops at 13.

## Understand The Problem

- The picks keep the notebook order, and may skip totals.
- A chain of two totals is not a chain, so the answer is never 1 or 2.
- The list rises strictly, so each value appears once.

> **Note:** Once you know the last two picks, the next pick is fixed. So the last two picks say everything about a chain.

## Coming Up With The Solution

### Example 1: a late chain

Take 1, 4, 5, 9, 14. For 5 the pair 1 and 4 gives a chain of 3. For 9 the pair 4 and 5 extends it to 4. For 14 the pair 5 and 9 extends it to 5. Every step only looks up the chain of its own pair.

**Why this example?** One chain grows through three lookups, so you can see the state moving from one pair to the next.

### Brute force

Try every pair as the start and keep searching the list for the next sum. There are about 4.5 million pairs and each search may read 3000 totals, which is far too slow.

### Optimal

Let `length[j][k]` be the longest chain ending with totals j and k. Fix k. Put one pointer on the smallest total and one just before k. If their sum is too small, move the left pointer; if too large, move the right one. When the sum equals the total at k, set `length[j][k]` to `length[i][j] + 1`, where a fresh pair counts as 2. The pair (i, j) has a smaller last total, so it is already finished.

## Writing The Solution

Read the input, call `longestSumRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-longest-fibonacci-like-run]]

The time complexity is O(n²) and the extra space is O(n²).

Common mistake: keeping one best chain for each last total. A shorter chain with a different second last pick can grow longer later.

**When the next element depends on the previous two, make the pair your state.**
