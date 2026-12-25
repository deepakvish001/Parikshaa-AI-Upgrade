## Problem

**Add up, over all ways to cut the row into crates of at most K parcels, the product of the largest grades.**

```text
Input   Output
3 2     18
3 1 2
```

With crates of at most two, the three parcels can be cut in three ways, and each way has 6 codes.

## Understand The Problem

- A crate with largest grade `g` gives `g` choices, so a plan count is a product.
- `f(i) = Σ f(j) · max(a_{j+1..i})` over the last cut `j`, with `j ≥ i - K`.
- The empty prefix has `f(0) = 1`.

> **Note:** Compare the true grades. Only the multiplications are taken modulo the prime.

## Coming Up With The Solution

### Example 1: one new larger grade

Let the cuts 0, 1, 2 have last-crate maximums 4, 2, 2. A new parcel of grade 3 leaves cut 0 alone and lifts cuts 1 and 2 together from 2 to 3. Their block is removed with value 2 and put back with value 3.

**Why this example?** A whole block changes at once, and only its sum of counts is needed.

### Brute force

For each end, look back over K parcels while tracking the maximum. With K near 70000 that is billions of steps.

### Optimal

Store blocks of cuts with the same maximum, maximums falling from front to back. A new grade pops every block that is not larger, and pushes one merged block. Its sum comes from prefix sums of f. After that, if cut `i-K-1` is now too old, subtract `f(i-K-1)` times the front block's maximum and shrink that block.

## Writing The Solution

Read the input, call `sealPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:seal-codes-over-every-crate-pl-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: dropping the oldest block only when all of it is too old.

**A limit on length trims one element a step, even inside a merged block.**
