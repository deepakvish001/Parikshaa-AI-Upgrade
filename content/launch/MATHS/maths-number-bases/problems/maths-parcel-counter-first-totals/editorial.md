## Problem

**Add the first K totals that can be made with at most c weights of each size, modulo 1000000007.**

```text
Input    Output
2        27
3 1 5    24
10 2 4
```

For b = 3 and c = 1 each size is used at most once. The five smallest totals are 1, 3, 4, 9 and 10, which add to 27.

## Understand The Problem

- A total is a number whose base `b` digits are all at most `c`.
- `c < b` means two different choices never give the same total.
- `K` is huge, so the totals cannot be listed.

> **Note:** The answer is taken modulo 1000000007, but K itself must never be reduced.

## Coming Up With The Solution

### Example 1: blocks of three digits

Take b = 10, c = 2, K = 5. In base 3 the numbers 1 to 5 are 1, 2, 10, 11, 12. Read in base 10 they are 1, 2, 10, 11, 12, and the sum is 36.

**Why this example?** The base 3 to base 10 step shows how the order stays the same while the values change.

### Brute force

Make every choice of weights, sort the totals and add the first K. With K near 10^15 there are at least that many choices, so it can never finish.

### Optimal

A total is a digit string in base b with digits 0 to c. Since c is smaller than b, a longer or lexicographically larger string is a larger number, the same order as in base c+1. So the j-th total is j written in base c+1 and read in base b. Now add over j from 0 to K, position by position. At position i the digits repeat in blocks of (c+1)^(i+1) numbers, each block holding every digit (c+1)^i times. Add the full blocks, then the partial block, and multiply by b^i modulo 1000000007.

## Writing The Solution

Read the input, call `firstTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-parcel-counter-first-tot-run]]

The time complexity is O(t · log K) and the extra space is O(1).

Common mistake: Letting the product of blocks, block size and digit sum overflow. Reduce after each multiplication.

**When digits are limited, the k-th such number is k in a smaller base, read in the big base.**
