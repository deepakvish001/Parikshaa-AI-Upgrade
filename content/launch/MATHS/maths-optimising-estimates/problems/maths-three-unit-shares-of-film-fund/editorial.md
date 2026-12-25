## Problem

**Count the ways to write `p/q` as three different unit shares and find the smallest possible `z`.**

```text
Input   Output
3 4     3 6
```

For 3/4 the three ways are 1/2 + 1/5 + 1/20, 1/2 + 1/6 + 1/12 and 1/3 + 1/4 + 1/6. The smallest `z` is 6.

## Understand The Problem

- A unit share has 1 on top.
- The order `x < y < z` means `1/x` is the largest share.
- Each set of three shares is counted once.

> **Note:** There is no limit on `z` in the statement, so we need limits that follow from the mathematics.

## Coming Up With The Solution

### Example 1: bounding the parts

Take 1/2. The largest share is below 1/2 and above 1/6, so `x` is 3, 4 or 5. For `x = 4` the rest is 1/4, and `y` lies between 4 and 8. `y = 5` gives 1/20, `y = 6` gives 1/12, and `y = 7` gives 3/28, not a unit share.

**Why this example?** Two short ranges replace an endless search, and only `z` is solved for.

### Brute force

Try all pairs up to a safe limit of millions. It works only when `q` is tiny.

### Optimal

The largest of three different shares is more than a third of the sum, so `1/x > p/(3q)`, and it is less than the whole sum. So `q/p < x < 3q/p`. What is left, `n/d = (p·x − q)/(q·x)`, is split into two shares, and the larger one gives `d/n < y < 2d/n`. Now `1/z = n/d − 1/y`, so `z = d·y/(n·y − d)`. It counts when the division is exact. Because `y < 2d/n`, `z` is larger than `y`. All work is in integers, and `d·y` needs 64 bits.

## Writing The Solution

Read the input, call `unitShares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-three-unit-shares-of-fil-run]]

The time complexity is O(q² log q / p²) and the extra space is O(1).

Common mistake: allowing `y = x` or `z = y`, or testing with floating numbers whether `z` is whole.

**Order the unknowns, and the largest part gives you both bounds.**
