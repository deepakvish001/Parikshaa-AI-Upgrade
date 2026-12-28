## Problem

**For each new message, find how many old messages lie within `r` and the mean of their importances.**

```text
Input      Output
1          3 60.000000
4 3 2 5    0 -1.000000
10 10 80   1 10.000000
13 14 40
30 30 10
10 14 60
10 10
30 36
33 34
```

The first new message has three old ones within 5, the second has none and the third has one that is exactly on the border.

## Understand The Problem

- The border belongs to the inside.
- A count of 0 gives the mean `-1`, which no real mean can be.
- Every row inside counts the same, however near it is.

> **Note:** With a fixed `k` a strange message still gets `k` neighbours, all far away, and a confident answer. A radius lets the program say that it does not know.

## Coming Up With The Solution

### Example 1: a line of four messages

Old counts 2, 5, 6, 20 have importances 10, 40, 70, 90 and `r = 3`. A new message with 5 has the distances 3, 0, 1, 15: three inside, mean 40. A new one with 12 has 10, 7, 6, 8: nobody, so 0 and -1.

**Why this example?** It shows a row on the border and a query that no one answers.

### Brute force

Two loops over 80 million pairs, with up to 8 counts each, would take minutes in plain Python.

### Optimal

Compare squares: they are whole numbers, so the border is exact. For 256 new messages one matrix product gives all their squared distances to the old ones. The table of 0 and 1 is summed along its rows for the counts and multiplied by `y` for the sums. Then the block is thrown away, so memory stays small for any `m`.

## Writing The Solution

Read the input, call `ask_within`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n m d) and the extra space is O(n B) for blocks of B new messages.

Common mistake: Building one table for all pairs. 80 million numbers of 8 bytes are 640 MB, and the subtraction for each count needs 8 times that.

**Reduce each block to the few numbers you need before you make the next.**
