## Problem

**Pack notes into fixed rows so that places, attention and goals never pass from one note into another.**

```text
Input     Output
1         2
3 5       7 3 4 0 0
2 7 3     0 1 0 1 0
2 4 0     3 -1 0 -1 -1
3 9 9 8   1 2 1 2 0
          1 3 3 7 0
          9 9 8 0 0
          0 1 2 0 0
          9 8 -1 -1 -1
          1 2 3 0 0
          1 3 6 0 0
```

Row 0 holds 7 3 and 4 0 with one empty place. The word 3 ends its note, so its goal is -1 and not 4; the word 4 begins again at place 0.

## Understand The Problem

- The mask has one table a row, because each row is packed in its own way.
- `-1` tells the loss to skip that place.
- The row may end in empty places, never have them in the middle.

> **Note:** A leak like this gives no error, only a model that is a little worse.

## Coming Up With The Solution

### Example 1: a row of 3 + 1

Notes 5 6 7 and 8 in a row of 4. Note numbers: 0 0 0 1. Places: 0 1 2 0. Goals: 6 7 -1 -1. The last place looks only at itself, though three words stand before it.

**Why this example?** The one-word note shows that being later in the row gives no right to look back.

### Brute force

For every pair of places ask whether both are in the same note. That is up to 10 million Python steps.

### Optimal

Write the note's number into an `owner` array while packing, -1 where nothing is. Comparing `owner` as a column with `owner` as a row gives the same-note table of all rows at once; the lower triangle and "not empty" finish the mask. A goal exists where the next place has the same owner.

## Writing The Solution

Read the input, call `fill_rows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(R · width^2) and the extra space is O(R · width^2).

Common mistake: Finding notes from the words, by looking for 0 or for equal words. Real words may look like filling, and two notes may be equal.

**Keep who owns each place, and every border follows from it.**
