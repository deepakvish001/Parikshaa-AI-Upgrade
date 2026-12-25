## Problem

**For each m find how many letters guarantee m letters for two different villages.**

```text
Input     Output
3 4       6 8 10 -1
3 5 2
1 2 3 4
```

With 5, 3, 2 and m = 2 the worst pile is 5 + 1 + 1 = 7, so 8 letters are enough.

## Understand The Problem

- The letters come out blind, so we must think of the worst order.
- Two villages must reach m, not one.
- The answer is -1 when fewer than two villages have m letters.

> **Note:** The counts are up to 10^9, so the answer needs 64 bits.

## Coming Up With The Solution

### Example 1: three villages, m = 3

Villages hold 6, 4, 4 and m = 3. The unlucky postman takes all 6, then 2 from each other village: 10 letters. The 11th gives some second village its third letter.

**Why this example?** The largest village is larger than m, so taking all of it wastes the most letters.

### Brute force

For each m add min(c, m - 1) over all villages. With 30000 values of each that is 900 million steps.

### Optimal

A pile that does not yet work has at most one village with m or more letters. So the biggest such pile takes one village whole and at most m - 1 from the rest. Changing the whole village from a small one to the largest never makes the pile smaller. One more letter than this pile is therefore certain, and fewer is not. Sort the counts, keep prefix sums, and binary search the first count of at least m - 1.

## Writing The Solution

Read the input, call `twoBundles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-post-office-two-full-bun-run]]

The time complexity is O((k + q) log k) and the extra space is O(k).

Common mistake: using the one group rule, min(c, m - 1) plus one, and then adding m. The first full village can swallow many more letters.

**Guarantee questions are answered by the largest pile that still fails.**
