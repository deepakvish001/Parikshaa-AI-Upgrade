## Problem

**Build one decoder block: look back at the written words, look at the encoder's notes, then the feed-forward part, each on a cleaned copy.**

```text
Input         Output
1             6.143960 0.708025
1 2 3 2 1 2   -0.180363 7.032349
3
3 1
0 4
1 0
0 1
2 2
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
```

Word 0 goes from (3, 1) to (4, 0) by looking at itself, then gains (1.143966, 0.708020) from the notes and (1, 0) from the feed-forward part.

## Understand The Problem

- `T` and `S` are different in general, so the second score table is not square.
- Each letter has its own number of real notes.
- The table changes after every part, so it is cleaned again before the next one.

> **Note:** The encoder reads a finished letter, so nothing there is in the future. That is why a translator may use the last source word for the first word it writes.

## Coming Up With The Solution

### Example 1: one word, two notes

Word 0 may see 1 written word, itself, with weight 1. If the notes score 0 and log 3 for it, the weights are 0.25 and 0.75. A third note that is filler gets 0, however large its numbers are.

**Why this example?** It puts the two masks next to each other for a single word.

### Brute force

Go letter by letter and word by word, cut the lists to the rows that may be seen, and use the plain formulas. No mask is needed, but the loops are slow in Python.

### Optimal

Write one `attend` that takes a table of allowed pairs. For the written words it is a lower triangle; for the notes it compares the column number with `lens`, shaped `(B, 1, 1, S)`. Forbidden scores become minus infinity, the largest score of each row is taken off, and the softmax gives forbidden rows exactly 0. Split into heads by a reshape followed by a swap of axes, and join them in the reverse order.

## Writing The Solution

Read the input, call `writer_block`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B T (T + S) d + B (T + S) d^2 + B T d m) and the extra space is O(B heads T (T + S)).

Common mistake: Using the triangle for the notes too. With `T = S` even the shapes fit, and nothing crashes.

**Your own words have a future; the notes do not.**
