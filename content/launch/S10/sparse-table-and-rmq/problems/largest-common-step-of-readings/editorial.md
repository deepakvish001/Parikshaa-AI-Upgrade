## Problem

**For each block of meters, find the largest step that writes every reading from the first one.**

```text
Input           Output
5 4             12
3 15 27 63 70   7
1 3             0
4 5             12
2 2
1 2
```

In the block 3, 15, 27 the gaps are 12 and 12, so the step is 12. The block 63, 70 has one gap, 7.

## Understand The Problem

- A step `d` works when `d` divides `a[i] - a[l]` for every `i` in the block.
- Equal readings give gaps of 0, and `gcd(0, 0)` is 0.

> **Note:** The first reading of a block changes with every query, so gaps from it cannot be stored.

## Coming Up With The Solution

### Example 1: three readings that go up unevenly

Take 10, 28, 58. The gaps from the first are 18 and 48, with gcd 6. The neighbour gaps are 18 and 30, with gcd 6 as well.

**Why this example?** The two sets of gaps are different numbers, yet their gcd is the same.

### Brute force

For each query, take the gcd over the whole block. With 30000 blocks of 30000 meters that is about 900 million steps.

### Optimal

Gaps from the first reading are sums of neighbour gaps, and neighbour gaps are differences of those. So both sets have the same gcd. Neighbour gaps do not depend on the query. Build a sparse table of their gcds. A block `l..r` holds the gaps `l` to `r - 1`; cover them with two blocks of length `2^k`. They may overlap, because taking a gcd twice changes nothing.

## Writing The Solution

Read the input, call `largestSteps`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:largest-common-step-of-reading-run]]

The time complexity is O(n log n + q) and the extra space is O(n log n).

Common mistake: using `r` gaps instead of `r - 1`, which pulls in a meter outside the block.

**When the start moves with each query, look at neighbour differences.**
