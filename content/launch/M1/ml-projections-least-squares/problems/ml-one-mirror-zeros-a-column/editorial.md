## Problem

**Find the one mirror that throws the first column on the first axis, and send every column through it.**

```text
Input   Output
1       -5.000000 -2.200000
2 2     0.000000 0.400000
3 1
4 2
```

The tip goes from (3, 4) to (-5, 0), a move along (8, 4). That arrow is v, and it also sends (1, 2) to (-2.2, 0.4).

## Understand The Problem

- The beams are columns, so one dot product belongs to each column, not to each row.
- The sign rule makes the tip travel the longer way.
- A first number of 0 counts as positive here, so alpha is negative.

> **Note:** The longer way is not only a rule to settle the answer. If the beam already lies nearly on the bench, the short way is a difference of two almost equal numbers, and its digits are lost.

## Coming Up With The Solution

### Example 1: a beam of three numbers

The column (1, 2, 2) has length 3, so it lands at (-3, 0, 0) and v = (4, 2, 2), v · v = 24. The column (3, 0, 0) has v · w = 12; twice 12 over 24 is 1, so it becomes (3, 0, 0) - (4, 2, 2) = (-1, -2, -2). Its length is still 3.

**Why this example?** Both lengths stay 3, which is a quick test for any mirror.

### Brute force

Write the mirror as a table of m by m numbers and multiply. With m = 20000 that is 400 million numbers, over 3 GB.

### Optimal

The mirror is the plain table minus one outer product, so it never has to exist. Get v, then the row of all v · w with one product, scale it by 2 / (v · v), and take the outer product of v and that row away. That costs about 4 · m · n steps.

## Writing The Solution

Read the input, call `mirror_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n) and the extra space is O(m · n).

Common mistake: Using the sign function for alpha. It gives 0 for 0, and the beam is then sent to nothing.

**A mirror is one arrow, so keep the arrow and never the table.**
