## Problem

**Count red and green rows where no red block is longer than a and no green block is longer than b.**

```text
Input   Output
4 2 1   5
```

With `a = 2` and `b = 1` the red and green endings for lengths 1 to 4 are 1 and 1, 2 and 1, 2 and 2, then 3 and 2. The total for length 4 is 5.

## Understand The Problem

- `a` limits red blocks, `b` limits green blocks.
- Every bangle is one of the two colours.
- The answer is taken modulo `1000000007`.

> **Note:** The limits are different, so the two colours need two separate counts.

## Coming Up With The Solution

### Example 1: strict green

Take n = 3, a = 3, b = 1. All 8 rows except those with two greens together are fine: GGR, RGG and GGG fail, so 5 remain.

**Why this example?** A small count can be checked by listing, and it shows the effect of one strict colour.

### Brute force

Build every row one bangle at a time. There are 2^n rows, so n = 100000 is impossible.

### Optimal

Cut a valid row just before its last block. That block has length 1 to `a` if red, and the part before ends in green (or is empty). So `red[i]` is the sum of `green[j]` for `j` from `i - a` to `i - 1`, with `green[0] = 1`. Green is the same with `b`. Keep prefix sums so each length is one subtraction.

## Writing The Solution

Read the input, call `countSets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bangle-string-two-run-limits-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: summing the last `a` values again for every length, or forgetting to make a difference positive.

**Count rows by their last block of one colour.**
