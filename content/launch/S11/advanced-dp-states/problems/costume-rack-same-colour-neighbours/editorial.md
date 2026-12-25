## Problem

**Count rows of coloured costumes that have exactly `k` neighbouring pairs of equal colour.**

```text
Input   Output
2 0     2
2 2
```

Two colours with two costumes each must alternate, and there are two ways to start.

## Understand The Problem

- `a[i]` costumes of colour `i` are identical.
- A run of three equal costumes holds two twin pairs.
- The answer is taken modulo `1000000007`.

> **Note:** If `k` is larger than the number of costumes minus the number of colours, the answer is 0.

## Coming Up With The Solution

### Example 1: inserting into a row

The row AA has three gaps, and the middle one lies inside a twin pair. Add one B. In the middle it gives ABA and breaks the pair. At an end it keeps the pair. So one way has 0 twin pairs and two ways have 1.

**Why this example?** It shows that a new block changes the count in two ways: its own inner pairs and the pair it breaks.

### Brute force

Build every row costume by costume. With 300 costumes the number of rows has hundreds of digits.

### Optimal

Add colours one at a time. The exact row does not matter, only its length and its number `s` of twin pairs. Cut the `c` new costumes into `b` blocks, in `C(c−1, b−1)` ways. Each block goes into a different gap, so that blocks do not merge. Choose `j` of those gaps among the `s` gaps inside pairs and `b − j` among the other gaps. The count of pairs becomes `s − j + (c − b)`. The length only grows by `c`, so the table stays small.

## Writing The Solution

Read the input, call `countRacks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:costume-rack-same-colour-neigh-run]]

The time complexity is O(n^3) in the worst case and the extra space is O(n^2).

Common mistake: Allowing two blocks in one gap, which counts the same row many times.

**Insert a whole group at once, and let the state keep only what a later insertion can see.**
