## Problem

**Split the 2k² tops into k crates with equal count, weight and spin.**

```text
Input   Output
2 1 1   1 4 6 7
        2 3 5 8
```

The first half 1, 2, 3, 4 goes to crates 0, 1, 1, 0. The second half 5, 6, 7, 8 goes to crates 1, 0, 0, 1. Both crates reach weight 18 and spin 102.

## Understand The Problem

- `a` and `d` do not change the split: `(a + dx)²` has only `x` and `x²` as new sums.
- The famous digit sum pattern needs `k³` numbers. Here there are only `2k²`.

> **Note:** The spins stay below 10^16, but the program never needs to add them.

## Coming Up With The Solution

### Example 1: k = 3, the crate with sum 0

In the first half the crate takes (i, j) = (0,0), (1,2), (2,1). The sum of `i · j` is 4. In the second half `j` becomes `2 - j`, so it takes (0,2), (1,0), (2,1), with sum 2. Together 6. Crate 1 has 4 + 2 and crate 2 has 1 + 5.

**Why this example?** The first halves 4, 4, 1 differ, and the second halves repair exactly this.

### Brute force

Try crates top by top and step back. Even 72 tops in 6 crates are hopeless.

### Optimal

Write a number of one half as `x = k · i + j`. Crate `(i + j) mod k` gets each `i` once and each `j` once, so counts and sums agree. In `x² = k²i² + 2kij + j²` only the sum of `i · j` can differ between crates. In the second half replace `j` by `k - 1 - j`. Then each sum `S` of `i · j` becomes `C - S` with the same `C` for all crates. The two halves add up to `C` everywhere. The shift of the second half by `k²` changes only counts and sums, which are equal.

## Writing The Solution

Read the input, call `equalCrates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:brass-tops-equal-spin-crates-run]]

The time complexity is O(k^2) and the extra space is O(k^2).

Common mistake: mirroring with `(k - j) mod k`. Then `j = 0` is not mirrored and the sums do not cancel.

**When one block leaves an error, build a second block with exactly the opposite error.**
