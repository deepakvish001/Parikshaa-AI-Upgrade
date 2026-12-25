## Problem

**Count the pairs of boxes with exactly one common ingredient.**

```text
Input   Output
4       5
1 2 3
3 4 5
5 1 6
3 2 1
```

There are 6 pairs. Boxes 1 and 4 are equal as sets and do not count. The other 5 pairs each share one ingredient.

## Understand The Problem

- A box is a set of 3 numbers; the written order is free.
- Pairs with 0, 2 or 3 common ingredients do not count.
- Equal boxes are still two different boxes.

> **Note:** The answer can be close to `8·10^8`, and S1 is larger than that.

## Coming Up With The Solution

### Example 1: three boxes with different overlaps

Boxes {1,2,3}, {1,2,4}, {4,5,6}. S1: ingredients 1, 2 and 4 are each in two boxes, so 3. S2: the couple (1,2) is in two boxes, so 1. S3 = 0. The answer 3 - 2 = 1 is the pair of the last two boxes.

**Why this example?** It has a pair with two common ingredients that must cancel out.

### Brute force

Compare every two boxes. For 40000 boxes that is 800 million comparisons.

### Optimal

For an ingredient, the pairs of boxes that both have it are easy to count. A pair with `t` common ingredients is counted `t` times in S1, `C(t,2)` times in S2 over couples and `C(t,3)` times in S3 over triples. We want 1, 0, 0 for t = 1, 2, 3. The weights 1, -2, 3 do that: t = 2 gives 2 - 2, t = 3 gives 3 - 6 + 3. Sort each box, then count its 3 singles, 3 couples and 1 triple in maps, adding the earlier count each time.

## Writing The Solution

Read the input, call `countPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sweet-boxes-share-exactly-one-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using the signs `+ - +`, which counts pairs with at least one common ingredient.

**Count by shared subsets, then choose the weights so that only the wanted overlap stays.**
