## Problem

**Print a pyramid of `n` rows whose card numbers run in a snake order and repeat after `m`.**

```text
Input   Output
4 7     ...1...
        ..3.2..
        .4.5.6.
        3.2.1.7
```

The count is 1, 2 and 3, 4 to 6, then 7, 1, 2, 3. Rows 2 and 4 are written from the right, so they read `3.2` and `3.2.1.7`.

## Understand The Problem

- Row `i` has exactly `i` cards.
- The count goes on across rows and returns to 1 only after `m`.
- Every line is `2n - 1` characters, padded with dots on both sides.

> **Note:** Two things are separate here: the order in which numbers are made, and the order in which they are written. Solve them one at a time.

## Coming Up With The Solution

### Example 1: a small pyramid with a short cycle

Take 3 rows with `m = 4`. Row 1 gets 1, so it is `..1..`. Row 2 gets 2 and 3 and is turned, so it is `.3.2.`. Row 3 gets 4, then 1 and 2 after the restart, so it is `4.1.2`.

**Why this example?** It shows both a turned row and a restart of the count inside a row.

### Brute force

Make a grid of dots and walk it cell by cell, two columns at a time, in the direction of the row. It costs the size of the grid, which is at most about 180 thousand cells.

### Optimal

Keep one counter `used` for the whole pyramid. Card number `used`, counting from 0, shows `used % m + 1`. For each row, collect its cards in counting order. If the row number is even, reverse the list. Join the cards with single dots and put `n - i` dots on each side. Nothing is faster than this, because the picture itself has that many characters.

## Writing The Solution

Read the input, call `lampStairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lamp-steps-snake-count-run]]

The time complexity is O(n^2) and the extra space is O(n^2).

Common mistake: writing `used % m` as the card. It prints 0 where `m` should stand.

**Make the values in one order, then place them in another.**
