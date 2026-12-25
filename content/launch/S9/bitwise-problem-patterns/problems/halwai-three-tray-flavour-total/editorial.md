## Problem

**Add `(a | b) & c` over every way of taking one sweet from each tray, modulo 1000000007.**

```text
Input   Output
2       18
1 2
4 0
7 10
```

Tray A is 1, 2, tray B is 4, 0 and tray C is 7, 10. The four mixes of A and B are 5, 1, 6 and 2. With the sweet 7 the scores add to 14. With the sweet 10 the scores are 0, 0, 2 and 2, which add to 4. The eight boxes give 18.

## Understand The Problem

- A flavour number is a set of flavours, one bit for each.
- `a | b` has a bit when at least one of the two has it.
- `& c` keeps only the bits that `c` also has.
- There are `n` to the power 3 boxes, so they cannot be listed.

> **Note:** The bits never affect each other, so each one can be counted alone.

## Coming Up With The Solution

### Example 1: one bit, two sweets a tray

Look at bit 0 only, with A = 3, 2, B = 0, 1 and C = 1, 1. One sweet of A lacks the bit and one of B lacks it, so only 1 of the 4 pairs lacks it and 3 pairs have it. Both sweets of C have it. So 3 × 2 = 6 boxes score this bit, and each adds 1.

**Why this example?** One pair has the bit on both sides, and it must be counted once, not twice.

### Brute force

Try all triples. With 25000 sweets in each tray that is more than 15 thousand billion boxes, far too slow.

### Optimal

A score is the sum of 2^k over the bits it has. So the total is a sum over bits of 2^k times the number of boxes that have bit k. For bit k, let `noA` and `noB` be the sweets without it. The good pairs are `n·n − noA·noB`. Multiply by the sweets of C that have the bit. Take the remainder after every multiplication.

## Writing The Solution

Read the input, call `flavourTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:halwai-three-tray-flavour-tota-run]]

The time complexity is O(30 n) and the extra space is O(1).

Common mistake: adding the pairs from A and the pairs from B, which counts a shared pair twice.

**To sum a bitwise expression over many choices, count the choices for one bit at a time.**
