## Problem

**For each pair of numbers, say whether they are close enough under a fixed and a relative tolerance.**

```text
Input                Output
2                    1 0 1
3 0.01 0.5           1 0 0 0
100.00 100.00 2.00
100.75 102.00 2.50
4 0.01 0.5
inf inf nan -inf
inf 5.00 nan inf
```

The pair 100 and 100.75 may differ by 1.0075 and differs by 0.75, so it gets 1. The pair 100 and 102 may differ by 1.02 but differs by 2, so it gets 0.

## Understand The Problem

- `atol` matters for small numbers, `rtol` for large ones; the larger of the two amounts counts.
- `inf` equals `inf` exactly, so it needs no tolerance.
- `nan` compared with anything, even itself, gives `False`.

> **Note:** Every test of a machine learning program compares floats this way. A plain `==` would fail on a correct answer.

## Coming Up With The Solution

### Example 1: two shopping bills

Take rtol 0.1 and atol 1. For 4 and 4.8 the share is 0.48, so 1 is allowed; the difference 0.8 is fine. For 50 and 54 the share is 5.4; the difference 4 is fine. For 4 and 8 only 1 is allowed; 4 is too much.

**Why this example?** The same difference, 4, is fine for a large pair and too much for a small one.

### Brute force

Go through the pairs one by one with a few `if` lines. It is correct, but slow in Python when there are millions of pairs.

### Optimal

Work on whole arrays. Find the differences and, place by place, the larger of the two allowed amounts. For `inf` against 5 both the difference and the allowed amount are `inf`, so the rule would wrongly say yes: use it only where both numbers are finite. Then add the pairs that are exactly equal, which brings back `inf` with `inf`.

## Writing The Solution

Read the input, call `close_enough`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Using `np.isclose` without reading its rule. It adds the two tolerances and takes the share of `b` only, so it accepts more.

**Ask how far apart two floats are, never whether they are the same.**
