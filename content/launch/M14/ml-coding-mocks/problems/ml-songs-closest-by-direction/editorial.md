## Problem

**Repair a program that should rank songs by how well their direction matches the listener's.**

```text
Input   Output
1       1 2
3 2 2   1.000000 0.707107
1 0
3 4
10 0
1 1
```

The listener is (1, 0). Song 1 lies on the same line and gets 1, song 2 gets 0.707107 and song 0 gets 0.6. The two best are 1 and 2.

## Understand The Problem

- Only direction counts: a song ten times longer gets the same closeness.
- Rows of zeros have closeness 0, which beats a song pointing away.
- Rounding to 9 decimals makes equal directions true ties.

> **Note:** The error message is the lucky case. On a square table the shapes fit, no line complains, and the ranking is quietly wrong.

## Coming Up With The Solution

### Example 1: two songs with two numbers

The table is (3, 4) and (0, 1), the listener is (0, 1). The row lengths are 5 and 1, so the closeness is 0.8 and 1. The faulty program measures the columns, 3 and 4.12, and gets 4 / 3 and 1 / 4.12. A closeness above 1 is impossible, and that is the clue.

**Why this example?** The value above 1 proves the fault without reading any code.

### Brute force

Take each song alone, add its squares and products in a loop, and sort. This is right and easy to trust, so use it to check the repair on small tables.

### Optimal

Write the shape beside each line. The dot products have shape `(n,)`, so the lengths must have shape `(n,)` too: one for each row, with the squares added across the `d` columns. The program added them down the `n` rows and got `d` lengths. Change the axis, and the rest is right: the zero guard, the rounding and the stable sort.

## Writing The Solution

Read the input, call `closest_songs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d + n log n) and the extra space is O(n).

Common mistake: Making the error go away instead of the fault, for example with one length for the whole table. The program then runs and long songs win.

**Test with a table that is not square, and check that no closeness passes 1.**
