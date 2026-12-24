## Problem

**Count the square blocks of the quilt that have only one colour.**

```text
Input   Output
2 3     7
rrb
rrb
```

The six single patches are squares. The left block of 2 by 2 is all `r`, so it adds one more. The other block holds a `b`. The answer is 7.

## Understand The Problem

- A piece is a square: the same number of rows and columns, next to each other.
- Any colour is fine, as long as the whole piece has it.
- Overlapping pieces are all counted.

> **Note:** A single patch is already a plain square, so the answer is never less than `n * m`.

## Coming Up With The Solution

### Example 1: a corner of another colour

Take the rows `tt` and `ct`. The patch at the bottom right is `t`, but its left neighbour is `c`, so only the single patch ends there. Each of the four patches gives 1, and the answer is 4.

**Why this example?** One different neighbour is enough to stop a bigger square, so all three neighbours matter.

### Brute force

Try every corner and every size, and look at all patches inside. For a plain quilt of 500 by 500 this is billions of checks, far too slow.

### Optimal

Count every square at its bottom-right patch. If the largest plain square ending there has side `s`, then sizes 1 to `s` all end there, so this patch adds `s`. A square of side 2 or more needs the patches left, above and diagonal to have the same colour. Then `s` is 1 plus the smallest of the three sides at those patches. Only the row above is needed, so two arrays are enough.

## Writing The Solution

Read the input, call `countSquares`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:quilt-single-colour-squares-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: checking only that the neighbour's side is positive, without comparing colours. Every patch has a side of at least 1, even when its colour differs.

**Add up the largest square side at every cell to count all the squares.**
