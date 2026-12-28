## Problem

**Count how often each id came right after each other id inside a message, and turn every row into shares.**

```text
Input     Output
1         2 1.000000
3 2 4     1 0.500000
3 1 0 2   2 1.000000
2 0 2     0 0.000000
0 2
3 0
2 4
1 2
```

Word 0 appears in both messages and word 2 follows it each time: count 2, share 1. The start mark is followed once by 1 and once by 0, so its share for 0 is 0.5.

## Understand The Problem

- A message of $m$ words gives $m + 1$ pairs, so an empty one gives 1.
- The row is the earlier id and the column the later one.
- The end mark's row is always zeros: nothing comes after it.

> **Note:** The start and end marks have separate ids here. That makes the empty row of the end mark easy to see.

## Coming Up With The Solution

### Example 1: two tiny messages

Take `V = 2` and the messages `1 1` and an empty one. Earlier ids: `2 1 1 2`. Later ids: `1 1 3 3`. The pairs are (2, 1), (1, 1), (1, 3), (2, 3). Row 2 holds two ones, so both shares are 0.5. Row 1 is the same.

**Why this example?** The empty message changes the start row, which is easy to forget.

### Brute force

For each asked cell, walk through all pairs again. With 2000 cells and 100,000 words that is 200 million steps.

### Optimal

Put `V` before every message to get the earlier ids, and `V + 1` after every message to get the later ids. The two arrays line up. Give each pair the number row times `V + 2` plus column, count the numbers once, and fold the result into a square table. Divide each row by its sum, or by 1 if the sum is 0.

## Writing The Solution

Read the input, call `next_word_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(words + n + V^2) and the extra space is O(words + V^2).

Common mistake: Joining all messages into one text and sliding over it. Then the end mark seems to be followed by a start mark.

**Mark every sentence first; then every pair you count is a real one.**
