## Problem

**Count the rows of all boxes that start with flavour 1, modulo `1000000007`.**

```text
Input     Output
4         180
3 1 2 1
```

One box of flavour 1 takes the first place. The remaining counts are 2, 1, 2, 1, so there are 180 rows.

## Understand The Problem

- Boxes of one flavour cannot be told apart.
- Every box must be used, and the first one is of flavour 1.
- `C(t, c)` is the number of ways to choose `c` places out of `t`.

> **Note:** If flavour 1 has no box, the answer is 0.

## Coming Up With The Solution

### Example 1: two flavours with two boxes each

Take 2 boxes of A and 2 of B, with A first. One A is fixed. That leaves 1 A and 2 B. The A can take any of 3 places, and B fills the rest, so there are 3 rows: AABB, ABAB, ABBA.

**Why this example?** The answer is small enough to list, and it shows that swapping two B boxes makes no new row.

### Brute force

Make every order of the boxes and keep the different ones. With 2000 boxes there are far too many orders.

### Optimal

Remove one box of flavour 1 for the front. Then add the flavours one at a time. When the row grows to `t` places with `c` new boxes, choose their places in `C(t, c)` ways. The older boxes fill the other places in their old order. Multiply these numbers. Pascal's triangle gives every `C(t, c)` with additions only, so no division of remainders is needed.

## Writing The Solution

Read the input, call `countShelves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-sweet-boxes-on-shelf-run]]

The time complexity is O(B^2), B is the total number of boxes and the extra space is O(B^2).

Common mistake: dividing one remainder by another, or forgetting to fix the first box.

**Equal items: choose their places, do not order them.**
