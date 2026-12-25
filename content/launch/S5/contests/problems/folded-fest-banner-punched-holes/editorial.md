## Problem

**For each `j`, name the square of the `j`-th hole after the folded and punched banner is opened.**

```text
Input     Output
5 2 2 5   1
4 1       7
1         10
3         14
4         20
6
8
```

Squares 1 and 4 of a pile of 5 are punched, and the two folds give pieces that are straight, mirrored, straight, mirrored.

## Understand The Problem

- Opening one fold adds the mirror image of what you had.
- Every piece of `w` squares holds exactly `m` holes.
- Numbers reach about 10^15, so use 64 bits.

> **Note:** It does not matter which half was on top in a fold: the holes are mirror images either way.

## Coming Up With The Solution

### Example 1: one punch, two folds

A pile of 4 squares, punch at 1, folded twice, so 16 squares. Pieces are straight, mirrored, straight, mirrored. The holes are 1, 8, 9 and 16.

**Why this example?** The holes are not equally spaced, so a plain step of `w` gives wrong squares.

### Brute force

Unfold fold by fold and store all holes. With 30 folds and 30000 punches that is about 3 * 10^13 holes.

### Optimal

Think of the banner one level smaller as already solved: opening once more mirrors it. So pieces alternate. Sort the punches. For hole `j`, the piece is `(j - 1) / m` and the place is `(j - 1) % m`. An even piece gives `piece * w + p[at]`, an odd one `piece * w + w + 1 - p[m - 1 - at]`.

## Writing The Solution

Read the input, call `holePositions`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:folded-fest-banner-punched-hol-run]]

The time complexity is O(m log m + q) and the extra space is O(m).

Common mistake: mirroring the odd pieces but keeping their holes in the old order.

**Folding means mirroring: every second piece is reversed.**
